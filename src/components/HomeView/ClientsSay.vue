<script setup>
import {Swiper, SwiperSlide} from 'swiper/vue';
import {Navigation, Pagination, Autoplay} from 'swiper/modules';
import {clientsSay} from '@data/clientsSay';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const modules = [Navigation, Pagination, Autoplay];

const images = import.meta.glob(
    '@/assets/image/index-page/clients-say/*.{jpg,jpeg,png,webp,avif,svg}',
    {
      eager: true,
      import: 'default',
    }
);

const getImage = (image) => {
  return images[`/src/assets/image/index-page/clients-say/${image}`] || '';
};
</script>

<template>
  <section class="clients-say section bg-cream">
    <div class="center">
      <h2 class="text-center">What Our Clients Say</h2>

      <Swiper
          :modules="modules"
          :slides-per-view="1"
          :loop="true"
          :navigation="false"
          :pagination="{ clickable: true }"

      >
        <SwiperSlide
            v-for="slide in clientsSay"
            :key="slide.id"
        >
          <div class="slide">
            <div class="rating" :style="{ '--progress': `${slide.rating}%` }"></div>

            <p class="text">{{ slide.description }}</p>

            <div class="description">
              <img :src="getImage(slide.image)" alt="">

              <div>
                <h6>{{ slide.name }}</h6>
                <p>{{ slide.city }}</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<style scoped>

</style>