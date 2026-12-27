<template>
  <div>
    <PageIntro eyebrow="Tegneopgaver" title="Fra skitse til færdig 3D-model">
      Har du en idé, en knækket del eller bare et mål på et stykke papir? Jeg tegner modellen, så den kan printes. Du betaler kun, når du er tilfreds.
    </PageIntro>

    <section class="wrap price-row">
      <div class="card price-card">
        <h2 class="card-title">Pris</h2>
        <div class="options">
          <div class="option">
            <span class="option-label accent">Tegnet og printet hos mig – uden filen</span>
            <span class="option-price">Lavere timepris</span>
            <p class="muted">Skal du kun have det færdige print, betaler du ikke 500 kr. i timen og intet gebyr for filen. Du får én samlet pris for det hele i dit tilbud.</p>
          </div>
          <div class="option">
            <span class="option-label">Du får 3D-filen</span>
            <span class="option-price">1.000 kr. + 500 kr./time</span>
            <p class="muted">1.000 kr. for filen og 500 kr. i timen for tegnearbejdet.</p>
          </div>
        </div>
        <p class="muted"><strong>500 kr. i timen gælder kun, når du skal have selve 3D-filen</strong> – uanset om jeg også printer den. Skal du kun have det færdige print, er prisen lavere.</p>
      </div>
      <div class="card-dark risk-card">
        <h2 class="card-title">Ingen risiko</h2>
        <p>Du betaler først, når du er glad for designet, og jeg er sikker på, at jeg kan løse opgaven. Kan jeg ikke, koster det ikke noget.</p>
        <p>Bemærk: Jeg laver ikke tekniske tegninger eller forme til masseproduktion. Alt er tegnet til 3D-print.</p>
      </div>
    </section>

    <section class="band">
      <div class="wrap section-tight stack gap-36">
        <h2 class="h2">Sådan foregår det</h2>
        <div class="steps" style="--min: 220px">
          <div v-for="(s, i) in steps" :key="s.title" class="step">
            <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ s.title }}</h3>
            <p class="muted">{{ s.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap section-tight copy">
      <div class="pic copy-pic">
        <img src="/img/kopi-original.webp" width="900" height="1200" alt="En 3D-printet kopi i grå plast ved siden af den sorte originale del" loading="lazy">
      </div>
      <div class="copy-text">
        <span class="copy-eyebrow">Eksempel</span>
        <h2 class="h2">Original og kopi</h2>
        <p class="muted">Den sorte del er originalen. Den grå er min kopi, tegnet efter mål og printet, så den passer ligesom originalen.</p>
        <p class="muted">Har du en plastdel, der er gået i stykker, eller mangler du flere af dem? Så kan jeg lave kopier af de fleste ting, og du betaler kun, hvis jeg kan tegne den.</p>
      </div>
    </section>

    <CtaBox title="Har du en tegneopgave?" button="Skriv om din idé" :href="MAILTO_TEGNEOPGAVE">
      Send en mail med en beskrivelse og gerne et billede med en lineal ved siden af.
    </CtaBox>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Tegneopgaver – Holbæk 3D Print',
  description: 'Fra skitse til færdig 3D-model: Jeg tegner reservedele og idéer, så de kan 3D-printes. Du betaler kun, når du er tilfreds.'
})

const steps = [
  { title: 'Vi snakker om idéen', text: 'Du fortæller, hvad du har brug for. Jeg giver dig en anslået pris.' },
  { title: 'Jeg tegner', text: 'Når du siger ja, går jeg i gang og viser dig undervejs, så du kan give feedback.' },
  { title: 'Du godkender', text: 'Når designet er som det skal være, får du den endelige pris og betaler.' },
  { title: 'Det bliver printet', text: 'Din del bliver printet, og du kan hente den eller få den sendt.' }
]
</script>

<style scoped>
.gap-36 { gap: 36px; }
.spacer { height: 72px; }

.price-row {
  padding-bottom: 72px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}
.price-card { flex: 1 1 520px; min-width: 0; }
.risk-card { flex: 1 1 340px; min-width: 0; }
.risk-card p { line-height: 1.55; color: var(--on-dark-2); }
.card-title { font-size: 28px; }

.options { display: flex; flex-wrap: wrap; gap: 16px; }
.option {
  flex: 1 1 220px;
  min-width: 0;
  background: var(--bg);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.option-label { font-size: 14px; font-weight: 600; color: var(--ink-3); }
.option-label.accent { color: var(--accent); }
.option-price {
  font-family: var(--font-head);
  font-weight: 700;
  font-size: 26px;
  line-height: 1.15;
}

.copy {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 48px;
}
.copy-pic { flex: 0 1 380px; aspect-ratio: 3 / 4; }
.copy-text { flex: 1 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.copy-text p { line-height: 1.6; }
.copy-eyebrow { font-size: 14px; font-weight: 600; color: var(--accent); }

@media (max-width: 600px) {
  .copy-pic { flex-basis: 100%; }
  .price-card, .risk-card { flex-basis: 100%; }
  .spacer { height: 56px; }
}
</style>
