<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: {
    type: String,
    default: 'Partners Lawvare Your Transtred Legal'
  },
  radius: {
    type: Number,
    default: 120
  }
})

const characters = computed(() => [...props.text])
</script>

<template>
  <div class="circle-text" :aria-label="text">
    <span
        v-for="(char, index) in characters"
        :key="index"
        class="char"
        :style="{
        '--i': index,
        '--count': characters.length
      }"
        aria-hidden="true"
    >
      {{ char === ' ' ? '\u00A0' : char }}
    </span>
  </div>
</template>

<style scoped>
.circle-text {
  position: relative;
  width: calc(v-bind('props.radius') * 2px);
  height: calc(v-bind('props.radius') * 2px);
  border-radius: 50%;
  animation: spin 12s linear infinite;

  .char {
    position: absolute;
    top: 50%;
    left: 50%;
    height: calc(v-bind('props.radius') * 1px);
    transform-origin: 50% 100%;
    transform:
        translate(-50%, -100%)
        rotate(calc(var(--i) * 1turn / var(--count)));
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>