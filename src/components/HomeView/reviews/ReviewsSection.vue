<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, A11y } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import { reviews } from './data.js';
import { getImage } from '@data/images';

const modules = [Pagination, A11y];
</script>

<template>
  <section class="reviews section bg-cream text-center" id="reviews">
    <div class="center">
      <h2 v-reveal>{{ reviews.title }}</h2>

      <div v-reveal>
        <Swiper
          :modules="modules"
          :pagination="{ clickable: true }"
          :slides-per-view="1"
          :loop="true"
        >
          <SwiperSlide
            v-for="(item, i) in reviews.items"
            :key="i"
          >
            <figure class="review">
              <div
                class="rating m-auto-x"
                :style="{ '--progress': `${item.rating}%` }"
                :aria-label="`${item.rating / 20} ${reviews.labels.rating}`"
              ></div>

              <blockquote>
                {{ item.description }}
              </blockquote>

              <figcaption>
                <img
                  v-if="item.image"
                  :src="getImage(item.image)"
                  alt=""
                  loading="lazy"
                >

                <span v-else class="initial">
                  {{ item.name.charAt(0).toUpperCase() }}
                </span>

                <div>
                  <strong>{{ item.name }}</strong>

                  <small>{{ item.city }}</small>
                </div>
              </figcaption>
            </figure>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./reviews.scss"></style>