<script setup>
import {footer} from './data';

const emit = defineEmits(['contact']);
</script>

<template>
  <footer class="main-footer dark" id="contact">
    <div class="center">
      <div
        v-gsap="{ selector: ':scope > *', stagger: .08 }"
        class="grid"
      >
        <div>
          <div class="description">
            <h2>{{ footer.info.title }}</h2>

            <p>{{ footer.info.description }}</p>

            <button class="btn" @click="emit('contact')">
              {{ footer.info.button }}
            </button>
          </div>
        </div>

        <nav :aria-label="footer.explore.title">
          <h3>{{ footer.explore.title }}</h3>

          <RouterLink
            v-for="(item, key) in footer.explore.navigation"
            :key="key"
            :to="item.to"
          >
            {{ item.title }}
          </RouterLink>
        </nav>

        <nav :aria-label="footer.more.title">
          <h3>{{ footer.more.title }}</h3>

          <RouterLink
            v-for="(item, key) in footer.more.navigation"
            :key="key"
            :to="item.to"
          >
            {{ item.title }}
          </RouterLink>

          <button @click="emit('contact')">
            {{ footer.more.button }}
          </button>
        </nav>

        <div>
          <h3>{{ footer.social.title }}</h3>

          <a
            v-for="(item, key) in footer.social.links"
            :key="key"
            :href="item.href"
          >
            {{ item.title }}
          </a>
        </div>

        <div>
          <h3>{{ footer.contact.title }}</h3>

          <p>
            <template
              v-for="(line, index) in footer.contact.address"
              :key="index"
            >
              <br v-if="index > 0">
              {{ line }}
            </template>
          </p>

          <p>{{ footer.contact.description }}</p>
        </div>
      </div>
    </div>

    <div class="bottom">
      <div class="center">
        <p>{{ footer.bottom.copyright }}</p>
        <p>{{ footer.bottom.description }}</p>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" src="./main-footer.scss"></style>