<script setup>
import { header } from '@data/header.js';

const navigation = Object.values(header.navigation);
</script>

<template>
  <nav class="main-nav">
    <RouterLink
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
    >
      {{ item.title }}
    </RouterLink>
  </nav>
</template>