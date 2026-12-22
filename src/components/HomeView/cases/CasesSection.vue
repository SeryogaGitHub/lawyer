<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectFade, A11y } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-fade'

import { cases } from './data.js'
import { getImage } from '@data/images'

const active = ref(0)
const slider = ref(null)
const previewSlider = ref(null)

function initPreview(swiper) {
  previewSlider.value = swiper
  syncPreview()
}

function syncPreview() {
  const nextIndex = (active.value + 1) % cases.length

  previewSlider.value?.slideToLoop(nextIndex)
}

function onSlideChange(swiper) {
  active.value = swiper.realIndex
  syncPreview()
}

function go(index) {
  slider.value?.slideToLoop(index)
}
</script>

<template>
  <section class="cases dark" id="cases">

    <!-- Основний слайдер -->
    <Swiper
      class="case-slider"
      :modules="[EffectFade, A11y]"
      effect="fade"
      :fade-effect="{ crossFade: true }"
      :loop="true"
      :speed="600"
      @swiper="slider = $event"
      @slide-change="onSlideChange"
    >
      <SwiperSlide
        v-for="item in cases"
        :key="item.title"
      >
        <article
          class="case-slide"
          :style="{
            backgroundImage: `url(${getImage(item.image)})`
          }"
        >
          <h2 class="h1">{{ item.title }}</h2>
        </article>
      </SwiperSlide>
    </Swiper>

    <!-- Слайдер прев’ю -->
    <div class="case-preview" v-gsap="{ y: 8 }">

      <Swiper
        class="preview-slider"
        :modules="[A11y]"
        :loop="true"
        :speed="600"
        :slides-per-view="1"
        :space-between="16"
        :breakpoints="{
          480: {
            slidesPerView: 1
          },
          768: {
            slidesPerView: 2
          },
          1100: {
            slidesPerView: 3
          }
        }"
        @swiper="initPreview"
      >
        <SwiperSlide
          v-for="(item, index) in cases"
          :key="item.title"
        >
          <button
            class="item"
            type="button"
            @click="go(index)"
          >
            <img
              :src="getImage(item.image)"
              :alt="item.title"
            >

            <span>
              <h6>{{ item.title }}</h6>
              <small>{{ item.category }}</small>
            </span>
          </button>
        </SwiperSlide>
      </Swiper>

      <!-- Навігація -->
      <div class="navigation">
        <button
          type="button"
          aria-label="Previous case"
          @click="slider?.slidePrev()"
        >
          ‹
        </button>

        <button
          type="button"
          aria-label="Next case"
          @click="slider?.slideNext()"
        >
          ›
        </button>
      </div>

    </div>
  </section>
</template>

<style lang="scss" src="./cases.scss"></style>