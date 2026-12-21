<script setup>
import { blog } from './data.js';
import {getImage} from '@data/images'

const emit = defineEmits(['preview']);

function openPreview(post) {
  emit('preview', {
    ...post,
    media: {
      ...post.media,
      src: post.media.type === 'image'
        ? getImage(post.media.src)
        : post.media.src
    }
  });
}
</script>

<template>
  <section class="blog section bg-cream" id="blog">
    <div class="center">
      <h2 v-gsap>{{ blog.title }}</h2>

      <p v-gsap class="section-intro">
        {{ blog.description }}
      </p>

      <div v-gsap="{ rotation: -30, y: -20 }">
        <RouterLink
          class="btn"
          :to="blog.button.to"
        >
          {{ blog.button.title }}
        </RouterLink>
      </div>

      <div class="list" id="blog-list">
        <article
          v-for="(post, i) in blog.posts"
          :key="post.title"
          v-gsap
          class="post"
          :class="{ featured: i === 0 }"
          :style="i === 0 ? {
            backgroundImage: `linear-gradient(90deg, #000c, #0001), url(${getImage(post.image)})`
          } : null"
        >
          <img
            v-if="i !== 0"
            :src="getImage(post.image)"
            :alt="post.title"
            loading="lazy"
          >

          <div class="description">
            <small>
              {{ post.date }} ·
              {{ blog.labels.readTime }}:
              {{ post.time }} {{ blog.labels.minutes }}
            </small>

            <h3>{{ post.title }}</h3>

            <p>{{ post.description }}</p>
          </div>

          <button
            class="btn"
            :class="{ outline: i !== 0 }"
            @click="emit('details', post)"
          >
            {{ blog.labels.readMore }}
          </button>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./blog.scss"></style>