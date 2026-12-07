<script setup>
import topImage from '@img/index-page/top-section/top-section.jpg'
import { topSection } from '@data/topSection.js'
</script>

<template>
  <section class="top-section">
    <div
        class="image"
        :style="{ backgroundImage: `url(${topImage})` }"
    ></div>

    <div class="center">
      <h1 class="title">{{ topSection.title }}</h1>

      <p class="description">
        {{ topSection.description }}
      </p>

      <a class="btn" :href="topSection.button.link">
        {{ topSection.button.text }}
      </a>
    </div>
  </section>
</template>

<style scoped>

</style>