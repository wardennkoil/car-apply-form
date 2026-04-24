<script setup lang="ts">
import heroImg from '../assets/hero.jpg'

function scrollToQuote() {
  document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="hero" class="hero" :style="{ backgroundImage: `linear-gradient(135deg, rgba(30, 30, 50, 0.35) 0%, rgba(25, 40, 65, 0.3) 50%, rgba(20, 55, 100, 0.3) 100%), url(${heroImg})` }">
    <div class="container hero-layout">
      <div class="hero-text">
        <a href="tel:14378495166" class="hero-phone">Call +1 (437) 849-5166</a>
        <h1>We Buy Cars For Cash Across Ontario</h1>
        <p class="hero-highlight">Get paid today for your used, damaged, scrap, or unwanted car</p>
        <p class="hero-description">
          Running or not, old or newer, accident damaged, high mileage, no safety, or just unwanted — send us your vehicle details and get a fast cash offer with pickup available anywhere in Ontario.
        </p>
        <a href="#quote" class="btn-primary hero-cta" @click.prevent="scrollToQuote">Get Your Free Offer</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 120px 0 80px;
  margin-top: var(--header-height);
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.hero-layout {
  display: flex;
  justify-content: center;
}

.hero-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
}

.hero-phone {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: 1px;
}

.hero-phone:hover {
  color: #fff;
}

h1 {
  font-family: var(--font-heading);
  font-size: 3.5rem;
  color: #fff;
  max-width: 800px;
  line-height: 1.15;
}

.hero-highlight {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: 1px;
}

.hero-description {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  line-height: 1.7;
}

.hero-cta {
  margin-top: 10px;
  font-size: 1.1rem;
  padding: 18px 48px;
}

/* Responsive: tablet */
@media (max-width: 768px) {
  .hero {
    padding: 80px 0 60px;
    min-height: auto;
  }

  h1 {
    font-size: 2.2rem;
  }

  .hero-highlight {
    font-size: 1.1rem;
  }

  .hero-description {
    font-size: 1rem;
  }
}

/* Responsive: mobile */
@media (max-width: 544px) {
  h1 {
    font-size: 1.8rem;
  }

  .hero-highlight {
    font-size: 1rem;
  }
}
</style>
