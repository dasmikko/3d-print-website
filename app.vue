<template>
  <a href="#indhold" class="skip-link">Spring til indhold</a>
  <SiteHeader />
  <main id="indhold">
    <NuxtPage />
  </main>
  <SiteFooter />
  <CookieConsent />
</template>

<style>
.skip-link {
  position: absolute;
  left: 16px;
  top: -100px;
  background: var(--ink);
  color: #FFFFFF;
  padding: 10px 16px;
  border-radius: 999px;
  z-index: 100;
}
.skip-link:focus { top: 12px; color: #FFFFFF; }
</style>
