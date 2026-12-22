<script setup>
import { whyWe } from './data.js';

const images = import.meta.glob(
  '@/assets/image/index-page/why-we/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true, import: 'default', query: '?url' }
)

const getImage = path => images[`/src/assets/image/index-page/why-we/${path}`]
</script>

<template>
  <section class="why bg-cream" id="about">
    <div class="center grid">
      <div>
        <h2 v-gsap>{{ whyWe.title }}</h2>

        <p v-gsap class="section-intro">
          {{ whyWe.description }}
        </p>

        <ul
          v-gsap="{ selector: 'li', stagger: .12 }"
          class="list"
        >
          <li
            v-for="item in whyWe.items"
            :key="item.title"
          >
            <span class="app-icon icon-gold" aria-hidden="true">
              <img :src="getImage(item.icon)" alt="">
            </span>

            <div>
              <h3>{{ item.title }}</h3>

              <p>{{ item.description }}</p>
            </div>
          </li>
        </ul>
      </div>

      <img
        :src="getImage(whyWe.image.src)"
        :alt="whyWe.image.alt"
        v-gsap="{ scale: 0.2, y: 350, start: 'top 120%', }"
        loading="lazy"
      >
    </div>
  </section>
</template>

<style lang="scss" src="./why.scss"></style>