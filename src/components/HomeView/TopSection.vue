<script setup>
  import topImage from '@img/index-page/top-section/top-section.jpg'
</script>

<template>
  <section class="top-section">
    <div class="image"
         :style="{ backgroundImage: `url(${topImage})` }"></div>

    <div class="center">
      <h1 class="title">Your Trusted Legal Partners for Every Step of the Way</h1>
      <p class="description">Offering tailored legal solutions to meet your unique needs, with professionalism and care at every step.</p>

      <a class="btn" href="#about">Learn More</a>
    </div>
  </section>
</template>

<style scoped>

</style>