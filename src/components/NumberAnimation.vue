<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  start: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    required: true
  },
  step: {
    type: Number,
    default: 1
  },
  delay: {
    type: Number,
    default: 140
  },
  suffix: {
    type: String,
    default: ''
  },
  prefix: {
    type: String,
    default: ''
  },
  threshold: {
    type: Number,
    default: 0.5
  }
})

const element = ref(null)
const current = ref(props.start)

let observer = null
let interval = null

const formatter = new Intl.NumberFormat('uk-UA', {
  maximumFractionDigits: 1
})

const formatted = computed(() => formatter.format(current.value))
const formattedMax = computed(() => formatter.format(props.max))

const stop = () => {
  clearInterval(interval)
  interval = null
}

const animate = () => {
  const step = Math.abs(props.step)

  if (
    current.value === props.max ||
    !Number.isFinite(step) ||
    step === 0 ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    current.value = props.max
    return
  }

  interval = setInterval(() => {
    if (current.value < props.max) {
      current.value = Math.min(current.value + step, props.max)
    } else {
      current.value = Math.max(current.value - step, props.max)
    }

    if (current.value === props.max) {
      stop()
    }
  }, props.delay)
}

onMounted(() => {
  if (!element.value) return

  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    if (entry.intersectionRatio < props.threshold) return

    animate()
    observer.disconnect()
  }, {
    threshold: props.threshold
  })

  observer.observe(element.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  stop()
})
</script>

<template>
  <span ref="element" class="number-animation">
    <span class="number-hide">
      {{ prefix }}{{ formattedMax }}{{ suffix }}
    </span>

    <span class="number-show" aria-hidden="true">
      {{ prefix }}{{ formatted }}{{ suffix }}
    </span>
  </span>
</template>

<style lang="scss" scoped>
.number-animation {
  position: relative;
  display: inline-block;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;

  .number-hide {
    opacity: 0;
    display: inline-block;
  }

  .number-show {
    position: absolute;
    top: 0;
    left: 0;
  }
}
</style>