<script setup lang="ts">
import { ref, watch } from 'vue'

const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About Us', href: '#about' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Service Areas', href: '#service-areas' },
]

function scrollTo(href: string) {
  isMobileMenuOpen.value = false
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

watch(isMobileMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#hero" class="logo" @click.prevent="scrollTo('#hero')">
        <img src="../assets/logo.png" alt="Cash For Cars GTA 24" class="logo-img" />
        <span class="logo-text"><span class="logo-cash">Cash</span> For <span class="logo-cars">Cars</span> GTA 24</span>
      </a>

      <nav class="nav-desktop">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          @click.prevent="scrollTo(link.href)"
        >
          {{ link.label }}
        </a>
      </nav>

      <a href="tel:14378495166" class="phone-cta btn-primary">
        Call +1 (437) 849-5166
      </a>

      <button
        class="hamburger"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle menu"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span class="hamburger-line" />
        <span class="hamburger-line" />
        <span class="hamburger-line" />
      </button>
    </div>

    <div
      v-if="isMobileMenuOpen"
      id="mobile-menu"
      class="mobile-menu"
    >
      <a
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        @click.prevent="scrollTo(link.href)"
      >
        {{ link.label }}
      </a>
      <a href="tel:14378495166" class="mobile-phone">
        Call +1 (437) 849-5166
      </a>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: var(--color-bg-dark);
  height: var(--header-height);
  border-bottom: 1px solid #eee;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.header-inner {
  display: flex;
  align-items: center;
  height: var(--header-height);
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-img {
  height: 50px;
  width: auto;
}

.logo-text {
  font-family: var(--font-heading);
  font-size: 1.4rem;
  color: var(--color-text);
  white-space: nowrap;
}

.logo-cash,
.logo-cars {
  color: var(--color-primary);
}

.nav-desktop {
  display: flex;
  gap: 20px;
  margin-left: auto;
}

.nav-desktop a {
  color: var(--color-text);
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
  transition: color 0.2s;
}

.nav-desktop a:hover {
  color: var(--color-primary);
}

.phone-cta {
  margin-left: 10px;
  padding: 8px 18px;
  font-size: 1.05rem;
  white-space: nowrap;
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  margin-left: auto;
}

.hamburger-line {
  display: block;
  width: 25px;
  height: 3px;
  background: var(--color-text);
  border-radius: 2px;
}

.mobile-menu {
  display: none;
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--color-bg-dark);
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  gap: 24px;
  z-index: 999;
}

.mobile-menu a {
  color: var(--color-text);
  font-size: 1.2rem;
  font-weight: 500;
}

.mobile-menu a:hover {
  color: var(--color-primary);
}

.mobile-phone {
  margin-top: 10px;
  color: var(--color-primary) !important;
  font-size: 1.4rem !important;
  font-weight: 700 !important;
}

@media (max-width: 768px) {
  .nav-desktop {
    display: none;
  }

  .phone-cta {
    display: none;
  }

  .hamburger {
    display: flex;
  }

  .mobile-menu {
    display: flex;
  }
}
</style>
