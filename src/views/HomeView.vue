<script setup>
import TopSection from '@/components/HomeView/top-block/TopSection.vue'
import ProtectingRights from '@/components/HomeView/protecting-rights/ProtectingRights.vue'
import WhySection from '@/components/HomeView/why/WhySection.vue'
import ExpertiseSection from '@/components/HomeView/expertise/ExpertiseSection.vue'
import ReviewsSection from '@/components/HomeView/reviews/ReviewsSection.vue'
import CasesSection from '@/components/HomeView/cases/CasesSection.vue'
import StatsSection from '@/components/HomeView/stats/StatsSection.vue'
import BlogSection from '@/components/HomeView/blog/BlogSection.vue'
import LegalSupport from '@/components/HomeView/legal-support/LegalSupport.vue'
import Header from "@/components/Header/Header.vue";

const emit = defineEmits(['contact', 'details'])
</script>

<template>
  <Header @contact="emit('contact')" />

  <TopSection />
  <ProtectingRights @details="emit('details', $event)" />
  <WhySection />
  <ExpertiseSection @details="emit('details', $event)" />
  <ReviewsSection />
  <CasesSection />
  <StatsSection />
  <BlogSection @details="emit('details', $event)" />
  <LegalSupport @contact="emit('contact')" />
</template>
