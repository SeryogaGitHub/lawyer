<script setup>
import {segmentedPicker} from "@data/segmentedPicker.js";
import NumberAnimation from "@/components/NumberAnimation.vue";

const images = import.meta.glob(
  '@/assets/image/index-page/segmented-picker/*.{jpg,jpeg,png,webp,avif,svg}',
  {
    eager: true,
    import: 'default',
  }
);

console.log(images);

const getImage = (image) => {
  return images[`/src/assets/image/index-page/segmented-picker/${image}`] || '';
};
</script>

<template>
  <section class="segmented-picker section">
    <div class="center">
      <div class="grid">
        <div
          v-for="item in segmentedPicker"
          :key="item.label"
          class="item"
        >
          <div class="icon-gold border">
            <img :src="getImage(item.icon)" alt="">
          </div>

          <div class="value">
            <NumberAnimation
              :max="item.value"
              :step="Math.round(item.value / 10)"
              suffix="+"
            />
          </div>

          <div class="label">{{ item.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>