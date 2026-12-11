<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p>DiscBag &copy; 2026 &ndash; Utvecklad med Vue.js &amp; Laravel REST API</p>
      <p class="footer-sub">Laboration 3 &ndash; Webbutveckling</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--primary);
  color: #d1d5db;
  padding: 1.5rem 0;
  margin-top: auto;
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.footer-sub {
  color: #9ca3af;
}
</style>
