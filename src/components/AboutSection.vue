<script setup lang="ts">
import aboutImg from '../assets/broken_car.png'
</script>

<template>
  <section id="about" class="about">
    <div class="container">
      <h2 class="section-title">Who We Are</h2>
      <div class="about-grid">
        <div class="about-text-col">
          <p class="about-text">
            Cash For Cars GTA 24 helps Ontario vehicle owners sell unwanted, damaged, scrap, and used cars quickly. We focus on simple offers, fast pickup, and an easy selling process without requiring safety, repairs, or cleaning.
          </p>
          <p class="about-list-title">We buy:</p>
          <ul class="about-list">
            <li>Cars with mechanical problems</li>
            <li>Cars without safety</li>
            <li>Accident damaged vehicles</li>
            <li>High mileage vehicles</li>
            <li>Scrap and junk cars</li>
            <li>Running or non-running vehicles</li>
          </ul>
        </div>
        <div class="about-image-col">
          <img :src="aboutImg" alt="Scrap car removal service in the GTA" class="about-img" loading="lazy" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: 80px 0;
  background: var(--color-bg);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.about-text-col {
  text-align: left;
}

.about-text {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--color-text-light);
}

.about-list-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-top: 24px;
  margin-bottom: 12px;
}

.about-list {
  list-style: disc;
  padding-left: 20px;
  font-size: 1.05rem;
  line-height: 2;
  color: var(--color-text-light);
}

.about-image-col {
  display: flex;
  align-items: center;
  justify-content: center;
}

.about-img {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
}

@media (max-width: 768px) {
  .about {
    padding: 60px 0;
  }

  .about-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .about-text-col {
    text-align: center;
  }
}
</style>
