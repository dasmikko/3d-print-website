<template>
  <div>
    <section class="wrap about">
      <div class="pic about-pic">
        <img src="/img/mikkel.webp" width="612" height="612" alt="Mikkel, der står bag Holbæk 3D Print">
      </div>
      <div class="about-text">
        <span class="eyebrow">Om mig</span>
        <h1 class="h1">Hej, jeg hedder Mikkel</h1>
        <p class="about-p">Til daglig arbejder jeg med IT som administrator og udvikler. I fritiden designer og printer jeg i 3D – og det er dét, Holbæk 3D Print er.</p>
        <p class="about-p">Idéen er enkel: Du skal kunne få glæde af 3D-print uden at købe dyrt udstyr eller lære avanceret software. Jeg hjælper med at finde, tilpasse eller tegne en løsning – især når en plastikdel er gået i stykker.</p>
        <div class="example">
          <strong>Et typisk eksempel</strong>
          <p class="muted">En strop på en rygsæk var knækket. I stedet for at lime den, fandt jeg en passende model og printede en ny del, der holder.</p>
        </div>
      </div>
    </section>

    <section class="band">
      <div class="wrap section-tight stack gap-32">
        <h2 class="h2">Værkstedet</h2>
        <div class="grid" style="--min: 300px; gap: 24px">
          <div class="card-soft">
            <span class="small">Printer 1</span>
            <h3 class="machine">Snapmaker U1</h3>
            <span class="muted">med 4 printhoveder – flere farver og materialer i ét print</span>
          </div>
          <div class="card-soft">
            <span class="small">Printer 2</span>
            <h3 class="machine">Bambu Lab X1C</h3>
            <span class="muted">med AMS 2 Pro</span>
          </div>
          <div class="card-dark" style="gap: 8px">
            <span class="small dark-small">Det betyder</span>
            <h3 class="machine">Flot finish</h3>
            <span class="dark-text">skarpe detaljer og flere farver i samme print</span>
          </div>
        </div>
      </div>
    </section>

    <div class="spacer" />

    <CtaBox title="Lad os printe noget sammen">
      Skriv til mig – tilbud er altid gratis og uforpligtende.
    </CtaBox>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Om mig – Holbæk 3D Print',
  description: 'Mød Mikkel bag Holbæk 3D Print: IT-mand og 3D-print-entusiast med to 3D-printere, der hjælper med reservedele og idéer.'
})
</script>

<style scoped>
.gap-32 { gap: 32px; }
.spacer { height: 72px; }

.about {
  padding-top: 56px;
  padding-bottom: 72px;
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
  align-items: center;
}
.about-pic { flex: 0 1 400px; aspect-ratio: 4 / 5; border-radius: 28px; }
.about-text {
  flex: 1 1 460px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.about-p { font-size: 18px; line-height: 1.65; color: var(--ink-2); }
.example {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.example strong { font-family: var(--font-head); font-size: 18px; }
.machine { font-size: 24px; }
.dark-small { color: var(--on-dark-3); }
.dark-text { color: var(--on-dark-2); }

@media (max-width: 600px) {
  .about { padding-top: 32px; gap: 32px; }
  .about-pic { flex-basis: 100%; aspect-ratio: 1 / 1; }
  .about-p { font-size: 17px; }
  .spacer { height: 56px; }
}
</style>
