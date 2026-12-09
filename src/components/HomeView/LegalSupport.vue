<script setup>
import {legalSupport} from '@data/legalSupport.js'
</script>

<template>
  <section
    class="legal-support section"
    :style="{ backgroundImage: `url(${legalSupport.background})` }"
  >
    <div class="center">
      <div class="description">
        <h2>{{ legalSupport.title }}</h2>

        <p>{{ legalSupport.description }}</p>
      </div>

      <a :href="legalSupport.button.href" class="btn">
        {{ legalSupport.button.text }}
      </a>
    </div>
  </section>
</template>

<style lang="scss" scoped>

</style>