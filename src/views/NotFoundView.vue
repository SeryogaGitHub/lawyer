<script setup>
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import {RouterLink} from "vue-router";

</script>
<template>
  <div class="page not-found">
    <Header />
    <main class="main-content">
      <section class="section">
        <div class="center">
          <div class="items">
            <div v-gsap class="top-image">
              <img src="@img/logo.svg" loading="lazy" alt="">
            </div>

            <div class="text section">
              <h1 class="h3">
                  localizedNotFoundPage.title
              </h1>

              <RouterLink
                to="/"
                class="btn"
              >
                {{ buttons.learnMore[locale] }}
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>

</template>