<script setup lang="ts">
interface Badge {
  title: string
  icon: string
}

const badges: Badge[] = [
  { title: 'No Safety Needed', icon: 'shield' },
  { title: 'Running or Not', icon: 'engine' },
  { title: 'Same-Day Pickup', icon: 'clock' },
]
</script>

<template>
  <section class="trust-badges" aria-label="Trust badges">
    <div class="container badges-row">
      <div
        v-for="badge in badges"
        :key="badge.title"
        class="badge"
      >
        <div class="badge-icon">
          <!-- Shield / No Safety -->
          <svg v-if="badge.icon === 'shield'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <polyline points="9 12 12 15 16 10" />
          </svg>
          <!-- Engine / Running or Not -->
          <svg v-if="badge.icon === 'engine'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 10h10v6H7z" /><path d="M12 6v4" /><path d="M5 16l-2 2" /><path d="M19 16l2 2" /><path d="M3 10h4" /><path d="M17 10h4" /><circle cx="12" cy="5" r="1" />
          </svg>
          <!-- Clock / Same-Day -->
          <svg v-if="badge.icon === 'clock'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <span class="badge-label">{{ badge.title }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-badges {
  background: var(--color-bg-light);
  padding: 20px 0;
}

.badges-row {
  display: flex;
  justify-content: center;
  gap: 48px;
}

.badge {
  display: flex;
  align-items: center;
  gap: 12px;
}

.badge-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: 50%;
  color: #fff;
  flex-shrink: 0;
}

.badge-icon svg {
  width: 20px;
  height: 20px;
}

.badge-label {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  color: var(--color-text);
  white-space: nowrap;
}

@media (max-width: 768px) {
  .badges-row {
    gap: 24px;
  }

  .badge-label {
    font-size: 0.95rem;
  }
}

@media (max-width: 544px) {
  .badges-row {
    flex-direction: column;
    align-items: flex-start;
    width: fit-content;
    margin: 0 auto;
    gap: 16px;
  }
}
</style>