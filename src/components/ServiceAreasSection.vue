<script setup lang="ts">
const serviceAreas = [
  'Toronto',
  'Scarborough',
  'Mississauga',
  'Brampton',
  'Markham',
  'Oshawa',
  'Ajax',
  'Innisfil',
  'King City',
  'Barrie',
]
</script>

<template>
  <section id="service-areas" class="service-areas">
    <div class="container">
      <h2 class="section-title">Areas We Serve</h2>
      <div class="areas-grid">
        <div
          v-for="area in serviceAreas"
          :key="area"
          class="area-badge"
        >
          <svg class="pin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
          </svg>
          {{ area }}
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.service-areas {
  padding: 80px 0;
  background: var(--color-bg);
}

.areas-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.area-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 12px;
  background: var(--color-bg-light);
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--color-text);
  transition: transform 0.2s, box-shadow 0.2s;
}

.area-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.pin-icon {
  width: 18px;
  height: 18px;
  color: var(--color-primary);
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .areas-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .service-areas {
    padding: 60px 0;
  }
}

@media (max-width: 544px) {
  .areas-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
