import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const raster = /\.(?:jpe?g|png|webp|avif|gif|ico|bmp|tiff?)$/i
const convertible = /\.(?:jpe?g|png)$/i
const textAsset = /\.(?:css|html?|m?js|json|xml|webmanifest)$/i
const hash = data => createHash('sha256').update(data).digest('hex')
const fmt = bytes => bytes >= 1024 * 1024
  ? (bytes / 1024 / 1024).toFixed(2) + ' MiB'
  : (bytes / 1024).toFixed(2) + ' KiB'
const pct = (before, after) => before ? ((before - after) / before * 100).toFixed(2) + '%' : '0.00%'
const tone = (color, value) => process.stdout.isTTY ? '\x1b[' + color + 'm' + value + '\x1b[0m' : value

export function imageOptimizer(options = {}) {
  const settings = {
    quality: 82,
    alphaQuality: 90,
    effort: 5,
    losslessPng: true,
    minSavingsPercent: 5,
    minSavingsBytes: 1024,
    concurrency: 3,
    ...options
  }
  const { concurrency, ...conversionSettings } = settings
  if (!Number.isInteger(concurrency) || concurrency < 1) throw new Error('concurrency must be a positive integer')
  let cacheDir
  let enabled = true
  const fingerprint = JSON.stringify({ version: 1, sharp: sharp.versions.sharp, vips: sharp.versions.vips, ...conversionSettings })

  async function optimize(source, name) {
    if (!convertible.test(name)) {
      return { status: 'skipped', reason: 'format preserved', before: source.length, after: source.length }
    }

    const key = hash(Buffer.concat([Buffer.from(fingerprint), Buffer.from(path.extname(name).toLowerCase()), source]))
    const metaPath = path.join(cacheDir, key + '.json')
    const webpPath = path.join(cacheDir, key + '.webp')
    try {
      const cached = JSON.parse(await readFile(metaPath, 'utf8'))
      if (cached.before === source.length && cached.status === 'converted') {
        const bytes = await readFile(webpPath)
        if (bytes.length === cached.after && hash(bytes) === cached.digest) return { ...cached, bytes, cached: true }
      }
      if (cached.before === source.length && cached.status === 'skipped') return { ...cached, cached: true }
    } catch { /* A cache miss or stale cache is harmless. */ }

    const image = sharp(source, { failOn: 'error' })
    const metadata = await image.metadata()
    let result
    if ((metadata.pages || 1) > 1) {
      result = { status: 'skipped', reason: 'animated/multipage raster', before: source.length, after: source.length }
    } else {
      const bytes = await image.autoOrient().webp({
        quality: settings.quality,
        alphaQuality: settings.alphaQuality,
        effort: settings.effort,
        lossless: settings.losslessPng && /\.png$/i.test(name)
      }).toBuffer()
      const saved = source.length - bytes.length
      const savingsPercent = saved / source.length * 100
      const accepted = saved > 0 && saved >= settings.minSavingsBytes && savingsPercent >= settings.minSavingsPercent
      result = accepted
        ? { status: 'converted', before: source.length, after: bytes.length, digest: hash(bytes), bytes }
        : { status: 'skipped', reason: saved <= 0 ? 'WebP is not smaller' : 'savings below threshold', before: source.length, after: source.length, candidate: bytes.length }
    }
    try {
      await mkdir(cacheDir, { recursive: true })
      const { bytes, ...meta } = result
      if (bytes) await writeFile(webpPath, bytes)
      await writeFile(metaPath, JSON.stringify(meta))
    } catch { /* A read-only cache must not prevent the build. */ }
    return result
  }

  return {
    name: 'image-optimizer',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      cacheDir = path.resolve(config.cacheDir, 'image-optimizer')
      // Late filename rewriting cannot safely update external source maps.
      enabled = !config.build.sourcemap
      if (!enabled) config.logger.warn('[image-optimizer] Source maps enabled; image conversion skipped to preserve maps.')
    },
    augmentChunkHash() {
      return fingerprint
    },
    generateBundle: {
      order: 'post',
      async handler(_output, bundle) {
        if (!enabled) return
        const started = Date.now()
        const files = Object.entries(bundle).filter(([name, asset]) => asset.type === 'asset' && raster.test(name))
        console.log(tone(36, '\n[image-optimizer] Checking ' + files.length + ' emitted raster assets'))
        const replacements = new Map()
        const results = []
        let next = 0
        let done = 0
        async function worker() {
          for (;;) {
            const index = next++
            if (index >= files.length) return
            const [name, asset] = files[index]
            const source = Buffer.from(asset.source)
            let result
            try {
              result = await optimize(source, name)
            } catch (error) {
              result = { status: 'error', reason: error.message, before: source.length, after: source.length }
            }
            results.push({ name, ...result })
            const status = result.status.toUpperCase()
            const color = result.status === 'converted' ? 32 : result.status === 'error' ? 31 : 33
            const candidate = result.candidate === undefined ? '' : ' (WebP candidate ' + fmt(result.candidate) + ')'
            console.log(tone(color, '[' + (++done) + '/' + files.length + '] ' + status) + ' ' + name
              + '  ' + fmt(result.before) + ' → ' + fmt(result.after)
              + '  saved ' + pct(result.before, result.after)
              + (result.reason ? ' — ' + result.reason : '') + candidate + (result.cached ? ' [cache]' : ''))
          }
        }
        await Promise.all(Array.from({ length: Math.min(concurrency, files.length) }, worker))
        for (const result of results) {
          if (result.status !== 'converted') continue
          const stem = result.name.replace(/\.[^.]+$/, '')
          const newName = stem + '-' + result.digest.slice(0, 10) + '.webp'
          if (bundle[newName]) {
            console.warn('[image-optimizer] Output name collision, original retained: ' + result.name)
            result.status = 'error'
            result.after = result.before
            continue
          }
          // Emit a properly named Rollup asset, then rewrite Vite-generated URLs.
          this.emitFile({ type: 'asset', fileName: newName, source: result.bytes })
          replacements.set(result.name, newName)
          delete bundle[result.name]
        }
        // Vite's emitted names are unique, hashed paths. Relative CSS/JS URLs may
        // use only the basename, so update both full and relative references.
        const pairs = [...replacements].flatMap(([oldName, newName]) => {
          const oldBase = path.posix.basename(oldName)
          const newBase = path.posix.basename(newName)
          return [[oldName, newName], [encodeURI(oldName), encodeURI(newName)],
            [oldBase, newBase], [encodeURIComponent(oldBase), encodeURIComponent(newBase)]]
        }).sort((a, b) => b[0].length - a[0].length)
        const rewrite = text => {
          for (const [from, to] of pairs) if (from !== to) text = text.replaceAll(from, to)
          return text
        }
        if (pairs.length) for (const [name, item] of Object.entries(bundle)) {
          if (item.type === 'chunk') item.code = rewrite(item.code)
          else if (textAsset.test(name)) item.source = rewrite(typeof item.source === 'string' ? item.source : Buffer.from(item.source).toString('utf8'))
        }
        const total = results.reduce((acc, result) => {
          acc.before += result.before
          acc.after += result.after
          acc[result.status]++
          return acc
        }, { before: 0, after: 0, converted: 0, skipped: 0, error: 0 })
        console.log(tone(36, '[image-optimizer] SUMMARY'))
        console.log('  Checked: ' + files.length + ' | Converted: ' + total.converted + ' | Skipped: ' + total.skipped + ' | Errors: ' + total.error)
        console.log('  ' + fmt(total.before) + ' → ' + fmt(total.after) + ' | Saved ' + fmt(total.before - total.after) + ' (' + pct(total.before, total.after) + ')')
        console.log('  Time: ' + ((Date.now() - started) / 1000).toFixed(2) + ' s\n')
      }
    }
  }
}
