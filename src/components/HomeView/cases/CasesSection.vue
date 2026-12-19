<script setup>
import {ref, computed} from 'vue'
import {Swiper, SwiperSlide} from 'swiper/vue'
import {EffectFade, A11y} from 'swiper/modules'
import 'swiper/css/effect-fade'
import {cases} from './data.js'
import {getImage} from '@data/images'

const active = ref(0)
const slider = ref(null)
const previews = computed(() => [1, 2, 3].map(offset => (active.value + offset) % cases.length))
const go = index => slider.value?.slideToLoop(index)
</script>
<template>
  <section class="cases dark" id="cases">
    <Swiper
      :modules="[EffectFade,A11y]"
      effect="fade"
      :fade-effect="{crossFade:true}"
      :loop="true"
      @swiper="slider=$event"
      @slide-change="active=$event.realIndex"
    >
      <SwiperSlide
        v-for="item in cases"
        :key="item.title"
      >
        <article
          class="case-slide"
          :style="{backgroundImage:'url('+getImage(item.image)+')'}"
        >
          <h2 class="h1">{{ item.title }}</h2>
        </article>
      </SwiperSlide>
    </Swiper>

    <div class="case-preview" v-gsap="{ y: 8 }">
      <button v-for="index in previews" :key="index" @click="go(index)" class="item">
        <img :src="getImage(cases[index].image)" alt="">

        <span>
          <h6>{{cases[index].title }}</h6>
          <small>{{ cases[index].category }}</small>
        </span>
      </button>

      <div class="navigation">
        <button aria-label="Previous case" @click="slider?.slidePrev()">‹</button>
        <button aria-label="Next case" @click="slider?.slideNext()">›</button>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./cases.scss"></style>
