import { copyFile, access } from 'node:fs/promises'
import path from 'node:path'

// Copy the final Vite HTML after Rollup and the image optimizer have finished.
// Web-history routes on GitHub Pages may still have HTTP 404 status.
export function pagesFallback() {
  return {
    name: 'spa-pages-fallback',
    apply: 'build',
    writeBundle: {
      order: 'post',
      async handler(output) {
        if (!output.dir) return
        const target = path.join(output.dir, '404.html')
        try {
          await access(target)
          // An explicit public/404.html should not be overwritten.
          console.log('[pages-fallback] Existing 404.html preserved.')
          return
        } catch { /* Generate the default only when absent. */ }
        await copyFile(path.join(output.dir, 'index.html'), target)
        console.log('[pages-fallback] Generated 404.html for history routing.')
      }
    }
  }
}
