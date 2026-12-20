<template>
  <div>
    <section class="wrap offer">
      <div class="offer-text">
        <span class="eyebrow">Få et tilbud</span>
        <h1 class="h1">Fortæl mig, hvad du vil have printet</h1>
        <p class="lead">Tilbud er gratis og uforpligtende. Skriver du før kl. 17, får du som regel svar samme dag – ellers næste hverdag.</p>
        <div class="buttons">
          <a :href="MAILTO_TILBUD" class="btn btn-accent big">Skriv en mail</a>
          <NuxtLink to="/faq" class="btn btn-light big">Læs FAQ først</NuxtLink>
        </div>
        <p class="note">Knappen åbner en mail til {{ EMAIL }} med punkterne skrevet ind. Kommer der ikke svar, så skriv på <a :href="FACEBOOK_URL" target="_blank" rel="noopener">Facebook</a>.</p>
      </div>
      <div class="card checklist">
        <h2>Det er godt at have med</h2>
        <ul>
          <li v-for="item in checklist" :key="item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            <span>{{ item }}</span>
          </li>
        </ul>
        <p class="small terms">Når du beder om et tilbud, accepterer du <NuxtLink to="/handelsbetingelser">handelsbetingelserne</NuxtLink>.</p>
      </div>
    </section>

    <section class="wrap info">
      <div class="grid" style="--min: 260px">
        <div class="card info-card">
          <strong>Ring hellere?</strong>
          <span class="muted"><a :href="PHONE_HREF">{{ PHONE }}</a> · {{ PHONE_HOURS }}</span>
        </div>
        <div class="card info-card">
          <strong>Afhentning</strong>
          <span class="muted">{{ ADDRESS }} – efter aftale</span>
        </div>
        <div class="card info-card">
          <strong>Forsendelse</strong>
          <span class="muted">I hele Danmark fra 35 kr.</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Få et tilbud – Holbæk 3D Print',
  description: 'Få et gratis og uforpligtende tilbud på 3D-print. Skriv en mail med hvad der skal printes, antal og farve – svar som regel samme dag.'
})

const checklist = [
  'Hvad skal printes – og hvad skal det bruges til',
  'En fil eller et link (STL, MakerWorld/Thingiverse eller et billede)',
  'Antal stykker',
  'Farve eller farver',
  'Hvornår du har brug for det'
]
</script>

<style scoped>
.offer {
  padding-top: 56px;
  padding-bottom: 80px;
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.offer-text {
  flex: 1 1 460px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.buttons { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px; }
.btn.big { font-size: 17px; padding: 18px 28px; }
.btn-light.big { padding: 17px 26px; }
.note { font-size: 15px; color: var(--ink-3); }

.checklist { flex: 1 1 420px; min-width: 0; }
.checklist h2 { font-size: 24px; margin-bottom: 6px; }
.checklist ul { margin: 0; padding: 0; list-style: none; }
.checklist li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 14px 0;
  border-top: 1px solid var(--line);
  font-size: 17px;
  line-height: 1.5;
}
.checklist svg { flex: none; margin-top: 1px; }
.terms { margin-top: 8px; }

.info { padding-bottom: 80px; }
.info-card { padding: 24px; gap: 4px; }

@media (max-width: 600px) {
  .offer { padding-top: 32px; }
}
</style>
