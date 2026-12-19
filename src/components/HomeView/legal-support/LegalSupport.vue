<script setup>
import consultation from '@img/index-page/legal-support/consultation.webp'
import {legalSupport} from './data.js'

defineEmits(['contact'])
</script>
<template>
  <section
    class="legal-support section dark"
    :style="{backgroundImage:'linear-gradient(90deg,#000d,#0002),url('+consultation+')'}"
  >

    <div class="center">
      <h2 v-gsap>{{ legalSupport.title }}</h2>

      <p v-gsap>{{ legalSupport.description }}</p>

      <div v-gsap="{ rotation: -30, y: -20 }">
        <button class="btn" @click="$emit('contact')">
          {{ legalSupport.buttonText }}
        </button>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./legal-support.scss"></style>
