<script setup>
import { whyWe } from './data.js';
import { getImage } from '@data/images';
import AppIcon from '@/components/AppIcon.vue';
</script>

<template>
  <section class="why section bg-cream pb-0" id="about">
    <div class="center grid">
      <div>
        <h2 v-reveal>{{ whyWe.title }}</h2>

        <p v-reveal class="section-intro">
          {{ whyWe.description }}
        </p>

        <ul
          v-reveal="{ selector: 'li', stagger: .12 }"
          class="list"
        >
          <li
            v-for="item in whyWe.items"
            :key="item.title"
          >
            <AppIcon :name="item.icon"/>

            <div>
              <h3>{{ item.title }}</h3>

              <p>{{ item.description }}</p>
            </div>
          </li>
        </ul>
      </div>

      <img
        v-reveal
        :src="getImage(whyWe.image.src)"
        :alt="whyWe.image.alt"
        loading="lazy"
      >
    </div>
  </section>
</template>

<style lang="scss" src="./why.scss"></style>