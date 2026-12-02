<script setup>
import {ref, watch, onUnmounted, onMounted, onBeforeUnmount} from 'vue';
import MainNav from "@/components/MainNav.vue";
import logo from '@/assets/image/logo.svg';
import BaseButton from "@/components/BaseButton.vue";

const btnMenu = ref(false);
const isScrolled = ref(false)

watch(btnMenu, (value) => {
  document.body.classList.toggle('open-menu', value);
});

onUnmounted(() => {
  document.body.classList.remove('open-menu');
});

const onScroll = () => { isScrolled.value = window.scrollY > 20 }

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

</script>

<template>
  <header class="main-header" :class="{ 'scroll': isScrolled }">
    <div class="center">
      <RouterLink
          to="/"
          class="logo">
        <img :src="logo" alt="logo">
      </RouterLink>

      <MainNav />

      <BaseButton type="buttons" class="btn">Get in Touch</BaseButton>

      <button
          class="btn-menu"
          :class="{ open: btnMenu }"
          @click="btnMenu = !btnMenu"
      >
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>