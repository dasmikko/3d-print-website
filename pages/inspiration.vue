<template>
  <div>
    <PageIntro eyebrow="Inspiration" title="Kun fantasien sætter grænser">
      Du kan få printet dit eget design eller en model, som andre har lavet. Her er lidt af det, der er kommet ud af printerne.
    </PageIntro>

    <section class="wrap sites">
      <div class="chips">
        <span class="chips-label">Find modeller på:</span>
        <a v-for="s in sites" :key="s" :href="`https://${s}`" class="chip" target="_blank" rel="noopener">{{ s }}</a>
      </div>
    </section>

    <section class="wrap gallery-section">
      <div class="gallery">
        <div v-for="item in items" :key="item.title" class="item">
          <div class="pic ratio-1">
            <img v-if="item.img && !failed.has(item.title)" :data-title="item.title" :src="item.img" :alt="item.alt" loading="lazy" referrerpolicy="no-referrer" @error="failed.add(item.title)">
            <span v-else>{{ item.title }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p class="muted">{{ item.text }}</p>
          <a v-if="item.link" :href="item.link" class="meta" target="_blank" rel="noopener">{{ item.meta }}</a>
          <span v-else class="meta">{{ item.meta }}</span>
        </div>
      </div>
    </section>

    <section class="band-dark">
      <div class="wrap section-tight litho">
        <div class="pic pic-dark litho-pic">
          <img src="/img/lithophane-milo.webp" width="1100" height="728" alt="Lithophane med et billede af hunden Milo, belyst bagfra" loading="lazy">
        </div>
        <div class="litho-text">
          <span class="litho-eyebrow">Populær gave</span>
          <h2 class="h2">Lithophane – dit billede i lys</h2>
          <p class="litho-p">Et printet billede, der først træder frem, når der er lys bagved. Kan også laves som nøglering eller vedhæng. Du får altid en forhåndsvisning, før du betaler.</p>
          <div class="sizes">
            <div v-for="s in sizes" :key="s.name" class="size">
              <span class="size-name">{{ s.name }}</span>
              <span class="size-dim">{{ s.dim }}</span>
              <span class="size-price">{{ s.price }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="spacer" />

    <CtaBox title="Fundet noget, du vil have printet?">
      Send linket eller filen, så får du et gratis tilbud.
    </CtaBox>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Inspiration – Holbæk 3D Print',
  description: 'Inspiration til hvad du kan få 3D-printet: eksempler fra værkstedet, hvor du finder modeller, og lithophane-billeder som gave.'
})

// Billeder, der ikke kunne indlæses (fx eksterne), vises som pladsholder
const failed = reactive(new Set<string>())

// Et billede kan fejle, før siden er hydreret – så fanges @error ikke. Tjek derfor ved mount.
onMounted(() => {
  document.querySelectorAll<HTMLImageElement>('.gallery img[data-title]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) failed.add(img.dataset.title!)
  })
})

const sites = ['makerworld.com', 'printables.com', 'thingiverse.com', 'cults3d.com']

// Benchy, OTF-kniv og Ruko-hætte bruger indtil videre billeder fra Thingiverse.
const items = [
  {
    title: '3D Benchy',
    text: 'Den lille båd, man tester 3D-printere med.',
    meta: 'Model: CreativeTools',
    link: 'https://www.thingiverse.com/thing:763622',
    img: 'https://cdn.thingiverse.com/renders/62/ab/d7/e3/ea/1_3D-printed_3DBenchy_by_Creative-Tools.com_display_large.JPG',
    alt: '3D Benchy – en lille 3D-printet båd'
  },
  {
    title: 'OTF fidget-kniv',
    text: 'Sjov at lege med – og helt uden skarp æg.',
    meta: 'Model: uhltimate',
    link: 'https://www.thingiverse.com/thing:6602686',
    img: 'https://cdn.thingiverse.com/assets/f3/9e/ca/5f/02/large_display_7c55d106-56b1-4e93-adc4-528b6b872b1a.jpeg',
    alt: '3D-printet OTF fidget-kniv'
  },
  {
    title: 'Hætte til Ruko-nøgle',
    text: 'Så kan du se med det samme, hvilken nøgle der passer til hvilken dør.',
    meta: 'Mit eget design',
    link: 'https://makerworld.com/en/models/719176',
    img: 'https://cdn.thingiverse.com/assets/6b/dd/93/b7/22/large_display_7a51fce2-5dc0-436b-8bdf-3bddf1208076.jpg',
    alt: 'Farvede 3D-printede hætter på Ruko-nøgler'
  },
  {
    title: 'Raspberry Pi 4 kabinet',
    text: 'Pænt og praktisk kabinet til den lille computer.',
    meta: 'Rød PLA',
    link: '',
    img: '/img/raspberry-pi-kabinet.webp',
    alt: '3D-printet Raspberry Pi 4 kabinet i rød PLA'
  },
  {
    title: 'Ny taskestrop-clips',
    text: 'Erstatning for en clips, der var gået i stykker.',
    meta: 'Model fra Thingiverse',
    link: 'https://www.thingiverse.com/thing:2636310',
    img: '/img/taskestrop-clips.webp',
    alt: 'Ny 3D-printet clips i lilla PLA på en rygsækstrop'
  },
  {
    title: 'Hundeposeholder',
    text: 'Sidder på snoren, så du ikke skal gå med posen i hånden på gåturen.',
    meta: 'Mit eget design',
    link: '',
    img: '/img/hundeposeholder.webp',
    alt: '3D-printet holder til hundeposer på en hundesnor'
  }
]

const sizes = [
  { name: 'Lille', dim: 'fra 10×10 cm', price: '100 kr.' },
  { name: 'Mellem', dim: 'fra 15×15 cm', price: '150 kr.' },
  { name: 'Stor', dim: 'op til 20×20 cm', price: '200 kr.' }
]
</script>

<style scoped>
.spacer { height: 72px; }

.sites { padding-bottom: 40px; }

.gallery-section { padding-bottom: 80px; }
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 32px 24px;
}
.item { display: flex; flex-direction: column; gap: 10px; }
.item h3 { margin-top: 4px; font-size: 20px; }
.item .muted { line-height: 1.5; }
.meta { font-size: 13px; color: var(--ink-3); }
a.meta:hover { color: var(--accent); }

.litho {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: center;
}
.litho-pic { flex: 0 1 340px; aspect-ratio: 3 / 4; border-radius: 22px; }
.litho-text {
  flex: 1 1 440px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.litho-eyebrow { font-size: 14px; font-weight: 600; color: #F4A27A; }
.litho-p { font-size: 17px; line-height: 1.6; color: var(--on-dark-2); }
.sizes { display: flex; flex-wrap: wrap; gap: 12px; }
.size {
  flex: 1 1 140px;
  background: var(--ph-dark);
  border-radius: 18px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.size-name { font-weight: 600; }
.size-dim { font-size: 14px; color: var(--on-dark-3); }
.size-price {
  font-family: var(--font-head);
  font-weight: 700;
  font-size: 28px;
  margin-top: 6px;
}

@media (max-width: 600px) {
  .litho-pic { flex-basis: 100%; aspect-ratio: 4 / 3; }
  .spacer { height: 56px; }
}
</style>
