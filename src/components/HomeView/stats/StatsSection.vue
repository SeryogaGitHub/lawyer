<script setup>
import {stats} from './data.js'
import AppIcon from '@/components/AppIcon.vue'

const images = import.meta.glob(
  '@/assets/image/index-page/stats-section/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true, import: 'default', query: '?url' }
)

const getImage = path => images[`/src/assets/image/index-page/stats-section/${path}`]
</script>
<template>
  <section class="stats section dark" aria-label="Our achievements">
    <div class="center grid">
      <article v-gsap v-for="item in stats" :key="item.label">
        <span class="app-icon icon-gold" aria-hidden="true">
          <img :src="getImage(item.icon)" alt="">
        </span>

        <strong>
          <span v-count="item.value" aria-hidden="true">{{ item.value }}</span>

          <span class="sr-only">{{item.value }}</span>
        </strong>

        <p>{{ item.label }}</p>
      </article>
    </div>
  </section>
</template>

<style lang="scss" src="./stats.scss"></style>
