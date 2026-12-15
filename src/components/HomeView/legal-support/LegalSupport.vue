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

    <div class="center" v-reveal="{ selector: 'h2, p, .btn', stagger: .12 }">
      <h2>{{ legalSupport.title }}</h2>

      <p>{{ legalSupport.description }}</p>

      <button class="btn" @click="$emit('contact')">{{ legalSupport.buttonText }}</button>
    </div>
  </section>
</template>

<style lang="scss" src="./legal-support.scss"></style>
