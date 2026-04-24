<script setup lang="ts">
interface ServiceItem {
  title: string
  description: string
  icon: string
}

const services: ServiceItem[] = [
  {
    title: 'Top Cash Paid',
    description: 'We offer the best prices for your junk or scrap car. Get up to $10,000 cash on the spot.',
    icon: 'cash',
  },
  {
    title: 'Free Towing',
    description: 'We tow your junk car from your driveway to the recycling facility completely free of charge.',
    icon: 'tow',
  },
  {
    title: 'Same Day Service',
    description: 'We can provide junk car removal service the same day within a few hours of your call.',
    icon: 'clock',
  },
  {
    title: 'All Makes & Models',
    description: 'We buy all makes and models regardless of the condition, age, or shape of the vehicle.',
    icon: 'car',
  },
  {
    title: '7 Days a Week',
    description: 'Our team is available 7 days a week to provide junk car and scrap car removal in the GTA.',
    icon: 'calendar',
  },
  {
    title: 'Hassle-Free',
    description: 'We handle all the paperwork and make the entire process easy, honest, and hassle-free.',
    icon: 'check',
  },
]
</script>

<template>
  <section id="services" class="services">
    <div class="container">
      <h2 class="section-title">Why Choose Us</h2>
      <div class="services-grid">
        <div
          v-for="service in services"
          :key="service.title"
          class="service-card"
        >
          <div class="service-icon">
            <!-- Cash icon -->
            <svg v-if="service.icon === 'cash'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <!-- Tow icon -->
            <svg v-if="service.icon === 'tow'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <!-- Clock icon -->
            <svg v-if="service.icon === 'clock'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            <!-- Car icon -->
            <svg v-if="service.icon === 'car'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 17h14M5 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-3h8l2 3h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2M5 17a2 2 0 1 0 4 0M19 17a2 2 0 1 0-4 0" />
            </svg>
            <!-- Calendar icon -->
            <svg v-if="service.icon === 'calendar'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <!-- Check icon -->
            <svg v-if="service.icon === 'check'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  padding: 80px 0;
  background: var(--color-bg);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.service-card {
  text-align: center;
  padding: 30px 20px;
  border-radius: 8px;
  background: var(--color-bg-light);
  transition: transform 0.2s, box-shadow 0.2s;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.service-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: 50%;
  color: #fff;
}

.service-icon svg {
  width: 28px;
  height: 28px;
}

h3 {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  margin-bottom: 10px;
  color: var(--color-text);
}

p {
  font-size: 0.9rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .services {
    padding: 60px 0;
  }
}

@media (max-width: 544px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
