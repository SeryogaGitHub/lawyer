<script setup>
import Header from '@/components/Header.vue';
import TopSection from '@/components/HomeView/TopSection.vue';
import Footer from "@/components/Footer.vue";
import ProtectingRights from "@/components/HomeView/ProtectingRights.vue";
</script>

<template>
  <div class="page">
    <Header />

    <main class="main-content">
      <TopSection />
      <ProtectingRights />
    </main>

    <Footer />
  </div>
</template>