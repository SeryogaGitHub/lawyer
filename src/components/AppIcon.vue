<script setup>
import {computed} from 'vue'

const props = defineProps(
  {
    name:
      {
        type: String,
        required: true
      }
  }
)

// Only trusted SVG files bundled with the project are loaded as inline markup,
// preserving currentColor and the original hover styles.
const icons = import.meta.glob([
  '@/assets/image/icon/*.svg',
  '@/assets/image/index-page/our-expertise/*.svg',
  '@/assets/image/index-page/why-we/*.svg'
], {eager: true, query: '?raw', import: 'default'})

const iconMap = Object.fromEntries(
  Object.entries(icons).map(([path, svg]) => [path.split('/').pop().replace('.svg', ''), svg])
)

const icon = computed(() => iconMap[props.name] || iconMap.shield)
</script>

<template>
  <span class="app-icon icon-gold" aria-hidden="true" v-html="icon"></span>
</template>
