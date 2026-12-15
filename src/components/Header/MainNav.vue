<script setup>
import { header } from './data.js';
import BaseButton from '@/components/BaseButton.vue';

defineProps({
  open: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['navigate', 'contact']);

const navigation = Object.values(header.navigation);
</script>

<template>
  <nav
    id="main-navigation"
    class="main-nav"
    :class="{ open }"
    aria-label="Main navigation"
  >
    <RouterLink
      v-for="(item, index) in navigation"
      :key="item.to"
      :to="item.to"
      :style="{ '--index': index }"
      @click="emit('navigate')"
    >
      {{ item.title }}
    </RouterLink>

    <BaseButton
      type="button"
      class="btn mobile-btn"
      :style="{ '--index': navigation.length }"
      @click="emit('contact')"
    >
      {{ header.button }}
    </BaseButton>
  </nav>
</template>