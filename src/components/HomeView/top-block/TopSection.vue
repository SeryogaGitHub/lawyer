<script setup>
import team from '@img/index-page/top-block/team.webp'
import {topSection} from './data.js'
</script>

<template>
  <section id="home" class="top-section">
    <div
      class="image"
      fetchpriority="high"
      :style="{ backgroundImage: `url(${team})` }"
      alt="Lawvare legal team"
    ></div>

    <div class="center" v-gsap="{ selector: 'h1, p', immediate: true, delay: .15, stagger: .14 }">
      <h1 class="title">{{ topSection.title }}</h1>

      <p class="description">
        {{ topSection.description }}
      </p>

      <div v-gsap="{ rotation: -30, y: -20 }">
        <RouterLink
          class="btn"
          :to="{ name: 'home', hash: topSection.button.to }"
        >
          {{ topSection.button.text }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./top-block.scss"></style>
