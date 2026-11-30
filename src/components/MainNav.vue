<script setup>
import { header } from '@data/header.js';
</script>

<template>
  <nav class="main-nav">
    <RouterLink
        v-for="item in header"
        :key="item.to"
        :to="item.to"
    >
      {{ item.title }}
    </RouterLink>
  </nav>
</template>