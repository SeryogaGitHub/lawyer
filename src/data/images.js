// One recursive Vite glob for local images. Pass a path relative to assets/image.
const images = import.meta.glob(
  '@/assets/image/**/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true, import: 'default', query: '?url' }
)

export const getImage = path => images[`/src/assets/image/${path}`]
