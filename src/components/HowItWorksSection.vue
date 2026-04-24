<script setup lang="ts">
interface Step {
  number: number
  title: string
  description: string
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Get a Quote',
    description: 'Call us or fill out the quote form to receive a free estimate for your vehicle.',
  },
  {
    number: 2,
    title: 'Accept Our Offer',
    description: 'Receive our best price offer immediately. No haggling, no hidden fees.',
  },
  {
    number: 3,
    title: 'Schedule Pickup',
    description: 'We schedule a convenient time to come and pick up your car at no extra cost.',
  },
  {
    number: 4,
    title: 'Get Cash on the Spot',
    description: 'We complete the paperwork, hand you cash, and tow your car away — all in one visit.',
  },
]
</script>

<template>
  <section id="how-it-works" class="how-it-works">
    <div class="container">
      <h2 class="section-title">How It Works</h2>
      <div class="steps-grid">
        <div
          v-for="step in steps"
          :key="step.number"
          class="step-card"
        >
          <div class="step-number">{{ step.number }}</div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-it-works {
  padding: 80px 0;
  background: var(--color-bg-light);
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.step-card {
  text-align: center;
  padding: 30px 15px;
}

.step-number {
  width: 60px;
  height: 60px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  color: #fff;
  font-family: var(--font-heading);
  font-size: 1.5rem;
  border-radius: 50%;
}

h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: var(--color-text);
}

p {
  font-size: 0.9rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .steps-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .how-it-works {
    padding: 60px 0;
  }
}

@media (max-width: 544px) {
  .steps-grid {
    grid-template-columns: 1fr;
  }
}
</style>
