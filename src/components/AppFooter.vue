<script setup lang="ts">
const currentYear = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Service Areas', href: '#service-areas' },
]

function scrollTo(href: string) {
  const id = href.replace('#', '')
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-col">
        <h3 class="footer-heading">Cash For Cars GTA 24</h3>
        <p>
          Toronto's trusted junk car and scrap car buyer for over 10 years. We provide easy, honest, and hassle-free scrap car removal services across the Greater Toronto Area.
        </p>
      </div>

      <div class="footer-col">
        <h3 class="footer-heading">Quick Links</h3>
        <ul>
          <li v-for="link in quickLinks" :key="link.href">
            <a :href="link.href" @click.prevent="scrollTo(link.href)">
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="footer-heading">Contact Us</h3>
        <p>
          <a href="tel:14378495166" class="phone-link">Call +1 (437) 849-5166</a>
        </p>
        <p class="location">Greater Toronto Area, Ontario</p>
        <p class="hours">Available 7 Days a Week</p>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        <p>&copy; {{ currentYear }} Cash For Cars GTA 24. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--color-bg-light);
  color: var(--color-footer-text);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
  padding: 60px 20px;
}

.footer-heading {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  margin-bottom: 16px;
  color: var(--color-text);
}

.footer-col p {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(68, 68, 68, 0.85);
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-col ul a {
  color: rgba(68, 68, 68, 0.85);
  font-size: 0.9rem;
  transition: color 0.2s;
}

.footer-col ul a:hover {
  color: var(--color-primary);
}

.phone-link {
  color: var(--color-primary) !important;
  font-size: 1.3rem !important;
  font-weight: 700;
}

.location,
.hours {
  margin-top: 8px;
}

.footer-bottom {
  border-top: 1px solid var(--color-border);
  padding: 20px 0;
  text-align: center;
}

.footer-bottom p {
  font-size: 0.85rem;
  color: rgba(68, 68, 68, 0.7);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 40px 20px;
  }
}
</style>
