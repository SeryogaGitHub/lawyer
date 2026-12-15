<script setup>
import { notFound } from './data.js';
</script>

<template>
  <section class="not-found section bg-cream">
    <div class="center text-center">
      <p class="code">{{ notFound.code }}</p>

      <h1>{{ notFound.title }}</h1>

      <p>{{ notFound.description }}</p>

      <RouterLink class="btn" :to="notFound.button.to">
        {{ notFound.button.title }}
      </RouterLink>
    </div>
  </section>
</template>

<style lang="scss" src="./not-found.scss"></style>