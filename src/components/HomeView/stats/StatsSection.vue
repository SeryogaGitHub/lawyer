<script setup>
import {stats} from './data.js'
import AppIcon from '@/components/AppIcon.vue'
</script>
<template>
  <section class="stats section dark" aria-label="Our achievements">
    <div class="center grid">
      <article v-reveal v-for="item in stats" :key="item.label">
        <AppIcon :name="item.icon"/>

        <strong>
          <span v-count="item.value" aria-hidden="true">{{ item.value }}</span>

          <span class="sr-only">{{item.value }}</span>
        </strong>

        <p>{{ item.label }}</p>
      </article>
    </div>
  </section>
</template>

<style lang="scss" src="./stats.scss"></style>
