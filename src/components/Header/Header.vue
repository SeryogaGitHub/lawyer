<script setup>
import {
  ref,
  watch,
  onMounted,
  onBeforeUnmount
} from 'vue';

import { useRoute } from 'vue-router';

import MainNav from './MainNav.vue';
import BaseButton from '@/components/BaseButton.vue';
import logo from '@/assets/image/logo.svg';
import { header } from './data.js';

const emit = defineEmits(['contact']);

const route = useRoute();

const btnMenu = ref(false);
const isScrolled = ref(false);

function toggleMenu() {
  btnMenu.value = !btnMenu.value;
}

function closeMenu() {
  btnMenu.value = false;
}

function openContact() {
  closeMenu();
  emit('contact');
}

function onScroll() {
  isScrolled.value = window.scrollY > 20;
}

function onResize() {
  if (window.innerWidth > 1024) {
    closeMenu();
  }
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    closeMenu();
  }
}

watch(btnMenu, (value) => {
  document.body.classList.toggle('open-menu', value);
});

watch(() => route.fullPath, closeMenu);

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKeydown);

  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onResize);
  window.removeEventListener('keydown', onKeydown);

  document.body.classList.remove('open-menu');
});
</script>

<template>
  <header
    class="main-header"
    :class="{
      scroll: isScrolled,
      open: btnMenu
    }"
  >
    <div class="center">
      <RouterLink
        to="/"
        class="logo"
        @click="closeMenu"
      >
        <img :src="logo" alt="Logo">
      </RouterLink>

      <MainNav
        :open="btnMenu"
        @navigate="closeMenu"
        @contact="openContact"
      />

      <BaseButton
        type="button"
        class="btn desktop-btn"
        @click="openContact"
      >
        {{ header.button }}
      </BaseButton>

      <button
        type="button"
        class="btn-menu"
        :class="{ open: btnMenu }"
        :aria-expanded="btnMenu"
        :aria-label="btnMenu ? 'Close menu' : 'Open menu'"
        aria-controls="main-navigation"
        @click="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<style lang="scss" src="./main-header.scss"></style>