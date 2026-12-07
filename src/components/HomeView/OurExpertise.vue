<script setup>
import {Swiper, SwiperSlide} from 'swiper/vue';
import {Navigation, Pagination, Autoplay} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const modules = [Navigation, Pagination, Autoplay];

const images = import.meta.glob(
    '@/assets/image/index-page/our-expertise/*.{jpg,jpeg,png,webp,avif,svg}',
    {
      eager: true,
      import: 'default',
    }
);

const getImage = (image) => {
  return images[`/src/assets/image/index-page/our-expertise/${image}`] || '';
};

const slides = [
  {
    id: 1,
    icon: 'our-expertise-slider-1.svg',
    title: 'Business Law',
    description: 'Providing tailored legal solutions for businesses of all sizes. Navigate contracts, compliance, and disputes with confidence.',
    link: '#',
  },
  {
    id: 2,
    icon: 'our-expertise-slider-2.svg',
    title: 'Corporate Law',
    description: 'Professional legal assistance for corporate governance and business transactions.',
    link: '#',
  },
  {
    id: 3,
    icon: 'our-expertise-slider-3.svg',
    title: 'Family Law',
    description: 'Providing reliable legal support for family matters.',
    link: '#',
  },
  {
    id: 4,
    icon: 'our-expertise-slider-4.svg',
    title: 'Family Law',
    description: 'Providing reliable legal support for family matters.',
    link: '#',
  },
  {
    id: 5,
    icon: 'our-expertise-slider-1.svg',
    title: 'Business Law',
    description: 'Providing tailored legal solutions for businesses of all sizes. Navigate contracts, compliance, and disputes with confidence.',
    link: '#',
  },
  {
    id: 6,
    icon: 'our-expertise-slider-2.svg',
    title: 'Corporate Law',
    description: 'Professional legal assistance for corporate governance and business transactions.',
    link: '#',
  },
  {
    id: 7,
    icon: 'our-expertise-slider-3.svg',
    title: 'Family Law',
    description: 'Providing reliable legal support for family matters.',
    link: '#',
  },
  {
    id: 8,
    icon: 'our-expertise-slider-4.svg',
    title: 'Family Law',
    description: 'Providing reliable legal support for family matters.',
    link: '#',
  },
];
</script>

<template>
  <section class="our-expertise  section">
    <div class="center">
      <div class="description">
        <h2>Our Expertise</h2>

        <p>
          Discover a diverse range of legal services designed to protect your interests. From family matters to corporate solutions, we’ve got you covered.
        </p>
      </div>

      <a href="#" class="btn border">View All</a>

      <div class="mt-52 our-expertise-slider">
        <Swiper
            :modules="modules"
            :slides-per-view="4"
            :space-between="24"
            :loop="true"
            :navigation="false"
            :pagination="{ clickable: true }"
            :autoplay="{ delay: 3000 }"
            :breakpoints="{
      320: { slidesPerView: 1 },
      576: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
      1200: { slidesPerView: 4 }
    }"
        >
          <SwiperSlide
              v-for="slide in slides"
              :key="slide.id"
          >
            <div class="slide">
              <div class="mb-32">
                <div class="icon-gold">
                  <img
                      v-if="getImage(slide.icon)"
                      :src="getImage(slide.icon)"
                      :alt="slide.title"
                  >
                </div>

                <h4>{{ slide.title }}</h4>
                <p>{{ slide.description }}</p>
              </div>

              <a :href="slide.link" class="btn border">
                Learn More
              </a>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>