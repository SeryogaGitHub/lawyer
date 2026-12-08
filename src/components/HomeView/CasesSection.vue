<script setup>
import {ref} from 'vue';

import {caseSection} from '@data/caseSection';

import {Swiper, SwiperSlide} from 'swiper/vue';
import {Thumbs, Navigation, Autoplay} from 'swiper/modules';

const modules = [Thumbs, Navigation, Autoplay];

const thumbsSwiper = ref(null);

const setThumbsSwiper = (swiper) => {
  thumbsSwiper.value = swiper;
};


const images = import.meta.glob(
  '@/assets/image/index-page/cases-section/*.{jpg,jpeg,png,webp,avif,svg}',
  {
    eager: true,
    import: 'default',
  }
);

const getImage = (image) => {
  return images[`/src/assets/image/index-page/cases-section/${image}`] || '';
};

</script>

<template>
  <section class="case-section">
    <Swiper
      class="main-swiper"
      :modules="modules"
      :slides-per-view="1"
      :loop="true"
      :thumbs="{ swiper: thumbsSwiper }"
    >
      <SwiperSlide v-for="slide in caseSection" :key="slide.id">
        <div class="main-slide" :style="{ backgroundImage: `url(${getImage(slide.image)})` }">
          <h2>{{ slide.title }}</h2>
        </div>
      </SwiperSlide>
    </Swiper>

    <Swiper
      class="preview-swiper"
      :modules="modules"
      :slides-per-view="3"
      :space-between="10"
      :loop="true"
      :watch-slides-progress="true"
      :navigation="true"
      @swiper="setThumbsSwiper"
    >
      <SwiperSlide v-for="slide in caseSection" :key="slide.id">
        <div class="preview-slide">
          <img :src="getImage(slide.image)" alt="">

          <div class="preview-content">
            <h6>{{ slide.title }}</h6>
            <p>{{ slide.category }}</p>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<style scoped>

</style>