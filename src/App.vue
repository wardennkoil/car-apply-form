<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import TrustBadges from './components/TrustBadges.vue'
import ServicesSection from './components/ServicesSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import AboutSection from './components/AboutSection.vue'
import QuoteFormSection from './components/QuoteFormSection.vue'
import ServiceAreasSection from './components/ServiceAreasSection.vue'
import FaqSection from './components/FaqSection.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <AppHeader />
  <main>
    <HeroSection />
    <TrustBadges />
    <ServicesSection />
    <HowItWorksSection />
    <AboutSection />
    <QuoteFormSection />
    <ServiceAreasSection />
    <FaqSection />
  </main>
  <AppFooter />
</template>
