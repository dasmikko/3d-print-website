<template>
  <div
    v-if="open"
    class="cookie-banner"
    role="dialog"
    aria-live="polite"
    aria-labelledby="cookie-title"
  >
    <div class="cookie-inner">
      <div class="cookie-text">
        <strong id="cookie-title">Cookie-samtykke</strong>
        <p>Vi bruger cookies til at forbedre din oplevelse og analysere trafik via Google Analytics. Ved at klikke "Accepter" godkender du vores brug af cookies.</p>
      </div>
      <div class="cookie-buttons">
        <button type="button" class="btn btn-accent" @click="accept">Accepter</button>
        <button type="button" class="btn btn-light" @click="decline">Afvis</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Google Analytics indlæses først, når brugeren klikker "Accepter"
// (nuxt-gtag kører med initMode: 'manual').
const STORAGE_KEY = 'cookie-consent'

const open = useCookieBanner()
const nuxtApp = useNuxtApp()
const { initialize, enableAnalytics, disableAnalytics } = useGtag()

function loadAnalytics () {
  enableAnalytics()
  nuxtApp.runWithContext(() => initialize())
}

onMounted(() => {
  const consent = localStorage.getItem(STORAGE_KEY)
  if (consent === 'accepted') {
    loadAnalytics()
  } else if (consent !== 'declined') {
    open.value = true
  }
})

function accept () {
  localStorage.setItem(STORAGE_KEY, 'accepted')
  open.value = false
  loadAnalytics()
}

function decline () {
  const wasAccepted = localStorage.getItem(STORAGE_KEY) === 'accepted'
  localStorage.setItem(STORAGE_KEY, 'declined')
  open.value = false
  if (wasAccepted) {
    // Stop indsamling med det samme og ryd Analytics-cookies.
    disableAnalytics()
    for (const name of document.cookie.split(';').map(c => c.split('=')[0].trim())) {
      if (name.startsWith('_ga')) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`
        document.cookie = `${name}=; Max-Age=0; path=/`
      }
    }
  }
}
</script>

<style scoped>
.cookie-banner {
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 50;
  display: flex;
  justify-content: center;
}
.cookie-inner {
  max-width: 1128px;
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 10px 30px rgba(28, 27, 25, 0.14);
  padding: 20px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
}
.cookie-text {
  flex: 1 1 420px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cookie-text strong { font-family: var(--font-head); font-size: 18px; }
.cookie-text p { font-size: 15px; line-height: 1.5; color: var(--ink-2); }
.cookie-buttons { display: flex; gap: 10px; flex-wrap: wrap; }
.cookie-buttons .btn { cursor: pointer; font: inherit; font-weight: 600; padding: 12px 22px; border: 1px solid transparent; }
.cookie-buttons .btn-light { border-color: var(--line-2); }
</style>
