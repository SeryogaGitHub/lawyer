<script setup>
import { protectingRights } from './data.js';
import { getImage } from '@data/images';

const emit = defineEmits(['details']);

function preview() {
  emit('details', {
    title: protectingRights.preview.title,
    previewImage: getImage(protectingRights.preview.image),
    description: protectingRights.preview.description
  });
}
</script>

<template>
  <section
    id="protecting-rights"
    class="protecting-rights section bg-cream"
  >
    <div class="center grid">
      <div class="left">
        <h2 v-reveal>{{ protectingRights.title }}</h2>

        <p v-reveal class="section-intro">
          {{ protectingRights.description }}
        </p>

        <RouterLink
          v-reveal
          class="btn"
          :to="protectingRights.button.to"
        >
          {{ protectingRights.button.title }}
        </RouterLink>

        <div
          v-reveal="{ selector: '.rights-card', stagger: .13 }"
          class="cards"
        >
          <button
            v-for="item in protectingRights.cards"
            :key="item.title"
            class="rights-card"
            type="button"
            @click="emit('details', item)"
          >
            <img
              :src="getImage(item.image)"
              alt=""
              loading="lazy"
            >

            <span class="content">
              <strong>{{ item.title }}</strong>
              <span>{{ item.description }}</span>
            </span>
          </button>
        </div>
      </div>

      <div class="right">
        <button
          v-reveal
          class="rights-preview"
          type="button"
          :aria-label="protectingRights.preview.ariaLabel"
          @click="preview"
        >
          <img
            :src="getImage(protectingRights.preview.image)"
            :alt="protectingRights.preview.alt"
            loading="lazy"
          >

          <span class="badge">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path
                  id="rights-circle"
                  d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                />
              </defs>

              <text>
                <textPath
                  href="#rights-circle"
                  textLength="267"
                >
                  {{ protectingRights.preview.badge }}
                </textPath>
              </text>
            </svg>

            <span class="triangle" aria-hidden="true"></span>
          </span>
        </button>

        <div class="rights-skills">
          <div
            v-for="skill in protectingRights.skills"
            :key="skill.title"
            class="rights-skill"
          >
            <div class="label">
              <span>{{ skill.title }}</span>
              <span>{{ skill.value }}%</span>
            </div>

            <div
              class="track"
              role="progressbar"
              :aria-label="skill.title"
              :aria-valuenow="skill.value"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span
                v-progress
                :style="{ width: `${skill.value}%` }"
              ></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./protecting-rights.scss"></style>