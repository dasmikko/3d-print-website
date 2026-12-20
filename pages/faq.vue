<template>
  <div>
    <PageIntro eyebrow="FAQ" title="Ofte stillede spørgsmål">
      Her er svar på det, folk oftest spørger om. Tryk på et spørgsmål for at se svaret.
    </PageIntro>

    <section class="wrap faq">
      <div v-for="group in groups" :key="group.title" class="group">
        <h2>{{ group.title }}</h2>
        <div class="list">
          <details v-for="q in group.items" :key="q.q">
            <summary>{{ q.q }}</summary>
            <p>{{ q.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <CtaBox title="Fandt du ikke svaret?">
      Skriv til mig, så svarer jeg så hurtigt jeg kan.
    </CtaBox>
  </div>
</template>

<script setup lang="ts">
const groups = [
  {
    title: 'Bestilling og pris',
    items: [
      { q: 'Hvordan bestiller jeg?', a: 'Send mig en mail (eller ring) og fortæl, hvad du gerne vil have printet. Du får et gratis tilbud, og når du har sagt ja og betalt, går jeg i gang. Du betaler med MobilePay eller bankoverførsel.' },
      { q: 'Hvad koster et print?', a: 'Det afhænger af, hvor stort det er, og hvad det skal laves af. Mindsteprisen er 30 kr. – små ting kan printes sammen, så du når op på den.' },
      { q: 'Hvad kan jeg få printet?', a: 'Næsten alt: reservedele, figurer, gaver, små opfindelser og meget mere. Ophavsretsbeskyttede ting printer jeg kun med dokumenteret tilladelse.' },
      { q: 'Hvor stort kan et print være?', a: 'Op til ca. 25 cm på hver led.' },
      { q: 'Kan du 3D-scanne ting?', a: 'Ikke lige nu, men det kommer måske senere.' }
    ]
  },
  {
    title: 'Når du får dit print',
    items: [
      { q: 'Skal jeg selv vælge materiale?', a: 'Nej. Fortæl mig bare, hvad tingen skal bruges til – fx om den skal stå ude eller kunne bøjes – så vælger jeg det, der passer bedst. Du vælger selv farven.' },
      { q: 'Er printet færdigt, når jeg får det?', a: 'Ja. Jeg gør det klar, så du kan bruge det med det samme.' },
      { q: 'Passer det helt præcist?', a: 'Et 3D-print kan have små skønhedsfejl. Kommer modellen fra dig eller fra nettet, kan jeg ikke love, at mål og pasform er helt rigtige.' },
      { q: 'Hvad hvis der er noget galt?', a: 'Send en mail med et billede, så finder vi en løsning. Går det i stykker under forsendelsen, eller holder printet ikke sammen, retter jeg selvfølgelig fejlen.' }
    ]
  }
]

useSeoMeta({
  title: 'FAQ – Holbæk 3D Print',
  description: 'Svar på de oftest stillede spørgsmål om 3D-print hos Holbæk 3D Print: bestilling, pris, størrelse, materialer og hvad du gør, hvis noget er galt.'
})

// FAQ som struktureret data til Google
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: groups.flatMap(g => g.items).map(i => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.a }
      }))
    })
  }]
})
</script>

<style scoped>
.faq { padding-bottom: 64px; }
.group {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 48px;
  padding: 24px 0;
}
.group h2 { flex: 0 1 280px; font-size: 24px; }
.list { flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; }
details { border-top: 1px solid var(--line); padding: 18px 0; }
summary {
  cursor: pointer;
  font-weight: 600;
  font-size: 17px;
  list-style-position: outside;
}
summary:hover { color: var(--accent); }
details p { margin-top: 10px; line-height: 1.6; color: var(--ink-2); }
</style>
