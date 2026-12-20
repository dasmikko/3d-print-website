<template>
  <div>
    <PageIntro eyebrow="Handelsbetingelser" title="Handelsbetingelser">
      Kort og klart: sådan handler vi. Har du spørgsmål, er du altid velkommen til at skrive.
    </PageIntro>

    <section class="wrap terms">
      <div v-for="(t, i) in terms" :key="t.title" class="term">
        <h2>{{ i + 1 }}. {{ t.title }}</h2>
        <p>{{ t.text }}</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Handelsbetingelser – Holbæk 3D Print',
  description: 'Handelsbetingelser for Holbæk 3D Print: priser, betaling, levering, reklamationsret, fortrydelsesret og returnering.'
})

const terms = [
  { title: 'Generelle oplysninger', text: `Holbæk 3D Print, ${ADDRESS}. E-mail: ${EMAIL}. Telefon: ${PHONE}.` },
  { title: 'Priser', text: 'Alle priser er i danske kroner og uden moms. Priser kan ændres løbende uden varsel.' },
  { title: 'Betaling', text: 'Du betaler med MobilePay eller bankoverførsel, når du har godkendt tilbuddet.' },
  { title: 'Rettigheder til filer', text: 'Du skal selv have rettighederne til de filer, du sender til print. Jeg kan afvise ordrer, der krænker andres rettigheder eller er i strid med loven.' },
  { title: 'Levering', text: 'Jeg sender til hele Danmark med PostNord, GLS eller DAO. Fragtprisen afhænger af, hvad der skal sendes, og står i dit tilbud. Ingen levering til udlandet, Færøerne eller Grønland. Indholdet bliver fotograferet ved pakning. Afhentning i Holbæk efter aftale.' },
  { title: 'Reklamationsret', text: 'Du har 2 års reklamationsret efter købeloven for fejl i materiale og fremstilling. Fejl fra forkert brug er ikke dækket. 3D-print kan have små unøjagtigheder, og jeg står ikke inde for mål, funktion eller pasform, når modellen kommer fra dig eller en ekstern kilde.' },
  { title: 'Fortrydelsesret', text: 'Der er ingen fortrydelsesret, fordi alt laves på bestilling efter dine ønsker (forbrugeraftalelovens § 18, stk. 2, nr. 3). Når du har godkendt tilbuddet og printet er gået i gang, kan bestillingen derfor ikke fortrydes.' },
  { title: 'Returnering', text: 'Da der ikke er fortrydelsesret, tager jeg kun varer retur, hvis der er en fejl (se punkt 6). Kontakt mig først med et billede af fejlen, så finder vi en løsning. Pakker sendt med efterkrav modtages ikke.' },
  { title: 'Cookies', text: 'Siden bruger Google Analytics, hvis du accepterer det i cookiebanneret.' }
]
</script>

<style scoped>
.terms { padding-bottom: 80px; }
.term {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 48px;
  padding: 24px 0;
  border-top: 1px solid var(--line);
}
.term h2 { flex: 0 1 260px; font-size: 20px; }
.term p { flex: 1 1 480px; min-width: 0; line-height: 1.65; color: var(--ink-2); }
</style>
