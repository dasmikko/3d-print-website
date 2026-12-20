<template>
  <header class="site-header wrap">
    <NuxtLink to="/" class="brand">
      <img src="/img/logo.svg" alt="" width="26" height="42" class="logo">
      <span>Holbæk 3D Print</span>
    </NuxtLink>
    <nav aria-label="Hovedmenu">
      <NuxtLink to="/tegne-opgaver">Tegneopgaver</NuxtLink>
      <NuxtLink to="/inspiration">Inspiration</NuxtLink>
      <NuxtLink to="/om-mig">Om mig</NuxtLink>
      <NuxtLink to="/faq">FAQ</NuxtLink>
      <NuxtLink to="/faa-et-tilbud" class="btn btn-dark nav-cta">Få et tilbud</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  padding-top: 20px;
  padding-bottom: 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
}
.logo {
  height: 42px;
  width: auto;
  transform: rotate(12deg);
}
.brand:hover .logo { transform: rotate(0deg); }
.logo { transition: transform .2s; }
.brand span {
  font-family: var(--font-head);
  font-weight: 700;
  font-size: 20px;
  letter-spacing: -0.01em;
}
nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 24px;
  font-size: 15px;
  font-weight: 500;
}
nav a { text-decoration: none; }
nav a.router-link-active:not(.nav-cta) {
  text-decoration: underline;
  text-underline-offset: 6px;
  text-decoration-thickness: 2px;
}
.nav-cta { padding: 12px 18px; }

@media (max-width: 600px) {
  nav { gap: 8px 18px; }
}
</style>
