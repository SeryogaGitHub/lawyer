<script setup>
import whyWeImage from '@img/index-page/why-we/why-we.png'
import { whyWe } from '@data/whyWe'


const images = import.meta.glob(
    '@/assets/image/index-page/why-we/*.{jpg,jpeg,png,webp,avif,svg}',
    {
      eager: true,
      import: 'default',
    }
);

const getImage = (image) => {
  return images[`/src/assets/image/index-page/why-we/${image}`] || '';
};
</script>

<template>
  <section class="why-we bg-cream">
    <div class="center">
      <div class="items">
        <div class="section">
          <h2>{{ whyWe.title }}</h2>

          <p>{{ whyWe.description }}</p>

          <ul class="list mt-52">
            <li
                v-for="feature in whyWe.features"
                :key="feature.icon"
            >
              <div class="icon-gold">
                <img :src="getImage(feature.icon)" alt="">
              </div>

              <div>
                <h3>{{ feature.title }}</h3>
                <p>{{ feature.description }}</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="image">
          <img
              :src="whyWeImage"
              class="m-auto-x"
              alt=""
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>