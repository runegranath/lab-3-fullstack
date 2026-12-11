<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand">
        <span class="disc-icon" aria-hidden="true">🥏</span>
        <span>DiscBag</span>
      </RouterLink>

      <nav class="main-nav" aria-label="Huvudmeny">
        <RouterLink to="/">Start</RouterLink>
        <RouterLink to="/discs">Min Discbag</RouterLink>
        <RouterLink to="/info">Om Vue.js</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  background-color: var(--primary);
  color: #ffffff;
  padding: 1rem 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ffffff;
  text-decoration: none;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.main-nav {
  display: flex;
  gap: 0.5rem;
}

.main-nav a {
  color: #e5e7eb;
  text-decoration: none;
  padding: 0.45rem 0.9rem;
  border-radius: var(--radius);
  font-weight: 500;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.main-nav a:hover {
  background-color: var(--primary-hover);
  color: #ffffff;
}

/* Aktiv rutt */
.main-nav a.router-link-exact-active {
  background-color: var(--accent);
  color: #ffffff;
}

@media (max-width: 540px) {
  .header-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .main-nav {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
