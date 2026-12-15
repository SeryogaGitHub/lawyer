import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm } from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import sharp from 'sharp'
import { build } from 'vite'
import { imageOptimizer } from '../helpers/image-optimizer.mjs'

test('build maps imports, CSS and srcset to smaller WebP; preserves small files, errors, alpha and source originals', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lawvare-image-test-'))
  try {
    const sourceDir = path.join(root, 'src')
    await mkdir(sourceDir)
    // Deliberately uncompressed fixtures to verify a real positive conversion.
    const width = 640, height = 480
    const pixels = Buffer.alloc(width * height * 4)
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      pixels[i] = (x * 5 + y * 3) % 256
      pixels[i + 1] = (x * 3 + y) % 256
      pixels[i + 2] = (x + y * 2) % 256
      pixels[i + 3] = x < width / 2 ? 128 : 255
    }
    const input = () => sharp(pixels, { raw: { width, height, channels: 4 } })
    const png = await input().png({ compressionLevel: 0 }).toBuffer()
    const jpg = await input().flatten({ background: '#fff' }).jpeg({ quality: 100, chromaSubsampling: '4:4:4' }).toBuffer()
    const tiny = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#123456' } }).jpeg().toBuffer()
    const bad = Buffer.from('not a valid image')
    for (const [file, data] of [['alpha.png', png], ['photo.jpg', jpg], ['tiny.jpg', tiny], ['broken.jpg', bad]]) {
      await writeFile(path.join(sourceDir, file), data)
    }
    await writeFile(path.join(root, 'index.html'), '<!doctype html><html><head><meta charset="utf-8"></head><body><img id="static" src="./src/photo.jpg"><img id="set" srcset="./src/photo.jpg 1x, ./src/alpha.png 2x"><div class="background"></div><div id="app"></div><script type="module" src="./src/main.js"></script></body></html>')
    await writeFile(path.join(sourceDir, 'main.css'), '.background{background-image:url("./alpha.png")}')
    await writeFile(path.join(sourceDir, 'main.js'), `import photo from './photo.jpg';
import './main.css';
const images = import.meta.glob('/src/*.jpg', { eager: true, query: '?url', import: 'default' });
document.querySelector('#app').dataset.url = photo;
document.querySelector('#app').dataset.images = JSON.stringify(images);`)
    const config = {
      root, configFile: false, base: './', cacheDir: path.join(root, '.cache'),
      plugins: [imageOptimizer()],
      build: { assetsInlineLimit: 0, minify: false }
    }
    await build(config)
    const dist = path.join(root, 'dist')
    const assets = await readdir(path.join(dist, 'assets'))
    const convertedPhoto = assets.find(n => n.startsWith('photo-') && n.endsWith('.webp'))
    const convertedAlpha = assets.find(n => n.startsWith('alpha-') && n.endsWith('.webp'))
    assert.ok(convertedPhoto, assets.join(', '))
    assert.ok(convertedAlpha, assets.join(', '))
    assert.ok(assets.some(n => n.startsWith('tiny-') && n.endsWith('.jpg')))
    assert.ok(assets.some(n => n.startsWith('broken-') && n.endsWith('.jpg')))
    assert.ok(!assets.some(n => n.startsWith('photo-') && n.endsWith('.jpg')))
    assert.ok(!assets.some(n => n.startsWith('alpha-') && n.endsWith('.png')))
    const photoBytes = await readFile(path.join(dist, 'assets', convertedPhoto))
    const alphaBytes = await readFile(path.join(dist, 'assets', convertedAlpha))
    assert.ok(photoBytes.length < jpg.length * 0.95)
    assert.ok(alphaBytes.length < png.length * 0.95)
    const alpha = await sharp(alphaBytes).metadata()
    assert.equal(alpha.hasAlpha, true)
    assert.equal(alpha.width, width)
    assert.equal(alpha.height, height)
    const css = await readFile(path.join(dist, 'assets', assets.find(n => n.endsWith('.css'))), 'utf8')
    const js = await readFile(path.join(dist, 'assets', assets.find(n => n.endsWith('.js'))), 'utf8')
    const html = await readFile(path.join(dist, 'index.html'), 'utf8')
    assert.ok(css.includes(convertedAlpha), css)
    assert.ok(js.includes(convertedPhoto), js)
    assert.ok(js.includes('/src/photo.jpg'), 'source glob key must remain unchanged')
    assert.ok(html.includes(convertedPhoto), html)
    assert.ok(html.includes(convertedAlpha), html)
    assert.deepEqual(await readFile(path.join(sourceDir, 'photo.jpg')), jpg)
    assert.deepEqual(await readFile(path.join(sourceDir, 'alpha.png')), png)
    assert.deepEqual(await readFile(path.join(sourceDir, 'tiny.jpg')), tiny)
    await build(config)
    assert.deepEqual((await readdir(path.join(dist, 'assets'))).sort(), assets.sort())
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
