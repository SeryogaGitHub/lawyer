import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { imageOptimizer } from './helpers/image-optimizer.mjs'
import { pagesFallback } from './helpers/pages-fallback.mjs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const base = env.VITE_BASE_PATH || '/'
  if (!base.startsWith('/') || !base.endsWith('/') || base.startsWith('//')) {
    throw new Error('VITE_BASE_PATH must start and end with a slash.')
  }
  return {
    plugins: [
      vue(),
      imageOptimizer({
        quality: 82,
        alphaQuality: 90,
        effort: 5,
        losslessPng: true,
        minSavingsPercent: 5,
        minSavingsBytes: 1024,
        concurrency: 3
      }),
      pagesFallback()
    ],
    base: '/lawyer/',
    build: {
      // Keep eligible rasters external so every one can be measured independently.
      assetsInlineLimit: (filePath) => /\.(?:jpe?g|png)$/i.test(filePath) ? false : undefined
    },
    resolve: { alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@data': fileURLToPath(new URL('./src/data', import.meta.url)),
      '@img': fileURLToPath(new URL('./src/assets/image', import.meta.url)),
      '@scss': fileURLToPath(new URL('./src/assets/scss', import.meta.url))
    }}
  }
})
