<script setup>
import {Swiper, SwiperSlide} from 'swiper/vue';
import {Pagination, A11y} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import {expertise} from './data.js';
import AppIcon from '@/components/AppIcon.vue';

const emit = defineEmits(['details']);

const modules = [Pagination, A11y];

const images = import.meta.glob(
  '@/assets/image/index-page/expertise-section/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true, import: 'default', query: '?url' }
)

const getImage = path => images[`/src/assets/image/index-page/expertise-section/${path}`]
</script>

<template>
  <section class="expertise section dark" id="services">
    <div class="center">
      <h2 v-gsap>{{ expertise.title }}</h2>

      <p v-gsap class="section-intro">
        {{ expertise.description }}
      </p>

      <div v-gsap="{ rotation: -30, y: -20 }">
        <RouterLink
          class="btn outline"
          :to="expertise.button.to"
        >
          {{ expertise.button.title }}
        </RouterLink>
      </div>

      <div v-gsap>
        <Swiper
          id="expertise-cards"
          :modules="modules"
          :pagination="{ clickable: true }"
          :space-between="0"
          :slides-per-view="1.15"
          :breakpoints="{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1100: { slidesPerView: 4 }
          }"
          :grab-cursor="true"
        >
          <SwiperSlide
            v-for="item in expertise.items"
            :key="item.title"
          >
            <article class="service-card">
              <div class="app-icon icon-gold" aria-hidden="true">
                <img :src="getImage(item.icon)" alt="">
              </div>

              <h3>{{ item.title }}</h3>

              <p>{{ item.description }}</p>

              <button
                class="btn border"
                @click="emit('details', item)"
              >
                {{ expertise.labels.learnMore }}
              </button>
            </article>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./expertise.scss"></style>