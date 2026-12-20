<template>
  <footer class="site-footer">
    <div class="wrap cols">
      <div class="col col-brand">
        <span class="brand">Holbæk 3D Print</span>
        <span>Lokal og personlig 3D-print i høj kvalitet.</span>
        <div class="figure" aria-hidden="true">
          <img src="/logo-noinfill.svg" alt="" width="62" height="100" loading="lazy">
        </div>
      </div>
      <div class="col col-contact">
        <strong>Kontakt</strong>
        <a :href="MAILTO_TILBUD">{{ EMAIL }}</a>
        <span><a :href="PHONE_HREF">{{ PHONE }}</a> · {{ PHONE_HOURS }}</span>
        <span>{{ ADDRESS }} (efter aftale)</span>
      </div>
      <div class="col">
        <strong>Sider</strong>
        <NuxtLink to="/faq">FAQ</NuxtLink>
        <NuxtLink to="/handelsbetingelser">Handelsbetingelser</NuxtLink>
        <a :href="TRUSTPILOT_URL" target="_blank" rel="noopener">Trustpilot</a>
      </div>
      <div class="col">
        <strong>Følg med</strong>
        <a :href="FACEBOOK_URL" target="_blank" rel="noopener">Facebook</a>
        <a :href="INSTAGRAM_URL" target="_blank" rel="noopener">Instagram</a>
      </div>
    </div>
    <div class="wrap bottom">
      <span>© {{ year }} Holbæk 3D Print · Lavet med ♥ og PLA</span>
      <button type="button" class="cookie-link" @click="cookieBanner = true">Cookie-indstillinger</button>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
const cookieBanner = useCookieBanner()
</script>

<style scoped>
.site-footer {
  background: var(--ink);
  color: var(--on-dark-2);
}
.cols {
  padding-top: 48px;
  padding-bottom: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 32px 64px;
  font-size: 15px;
  line-height: 1.6;
}
.col { flex: 1 1 160px; display: flex; flex-direction: column; gap: 4px; }
.col-brand { flex-basis: 260px; gap: 8px; }
.col-contact { flex-basis: 220px; }
.brand {
  font-family: var(--font-head);
  font-weight: 700;
  font-size: 20px;
  color: #FFFFFF;
}
.figure {
  margin-top: 16px;
  width: 62px;
  transform: rotate(12deg);
  transition: transform .3s;
}
.figure img {
  display: block;
  width: 100%;
  height: auto;
  animation: figure-float 4s ease-in-out infinite;
}
.figure:hover { transform: rotate(0deg); }
@keyframes figure-float {
  0%, 100% { transform: translateY(0) rotate(-3deg); }
  50% { transform: translateY(-10px) rotate(3deg); }
}
@media (prefers-reduced-motion: reduce) {
  .figure img { animation: none; }
}
strong { color: #FFFFFF; }
a { color: var(--on-dark-2); }
a:hover { color: #FFFFFF; }
.bottom {
  padding-bottom: 32px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  font-size: 13px;
  color: var(--on-dark-4);
}
.cookie-link {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: inherit;
  text-decoration: underline;
  cursor: pointer;
}
.cookie-link:hover { color: #FFFFFF; }
</style>
