<script setup>
import Header from '@/components/Header.vue';
import TopSection from '@/components/HomeView/TopSection.vue';
import Footer from "@/components/Footer.vue";
import ProtectingRights from "@/components/HomeView/ProtectingRights.vue";
import WhyWe from "@/components/HomeView/WhyWe.vue";
import OurExpertise from "@/components/HomeView/OurExpertise.vue";
import ClientsSay from "@/components/HomeView/ClientsSay.vue";
import CasesSection from "@/components/HomeView/CasesSection.vue";
import SegmentedPicker from "@/components/HomeView/SegmentedPicker.vue";
import LegalSupport from "@/components/HomeView/LegalSupport.vue";
</script>

<template>
  <div class="page">
    <Header />

    <main class="main-content">
      <TopSection />
      <ProtectingRights />
      <WhyWe />
      <OurExpertise />
      <ClientsSay />
      <CasesSection />
      <SegmentedPicker />
      <LegalSupport />
    </main>

    <Footer />
  </div>
</template>