<template>
  <div>
    <!-- HERO -->
    <section class="wrap hero">
      <div class="hero-text">
        <h1 class="hero-title">Har du en idé eller en knækket del? Jeg printer den.</h1>
        <p class="hero-lead">3D-print af dine egne designs, reservedele og små opfindelser. Lavet med omhu og sans for detaljen – i min fritid.</p>
        <div class="buttons">
          <NuxtLink to="/faa-et-tilbud" class="btn btn-accent">Få et gratis tilbud</NuxtLink>
          <NuxtLink to="/inspiration" class="btn btn-light">Mangler du inspiration?</NuxtLink>
        </div>
        <p class="small">★ Glade kunder på <a :href="TRUSTPILOT_URL" target="_blank" rel="noopener">Trustpilot</a> · Kvalitet frem for alt</p>
      </div>
      <div class="hero-media">
        <div class="pic hero-pic">
          <!-- Billedet ligger bagved og ses, mens videoen indlæses (eller hvis der ikke er angivet nogen video) -->
          <img src="/img/hero.webp" width="1400" height="933" alt="3D-printer i gang med at printe en del" fetchpriority="high">
          <iframe
            v-if="showVideo"
            ref="heroVideo"
            class="hero-video"
            :class="{ visible: videoVisible }"
            :src="heroVideoSrc"
            @load="listenToVideo"
            title="Video: 3D-printeren i gang"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerpolicy="strict-origin-when-cross-origin"
            tabindex="-1"
            aria-hidden="true"
          />
        </div>
        <div class="hero-note">
          <span class="note-small">Knækket plastdel?</span>
          <span class="note-big">Du betaler kun, hvis jeg kan tegne den</span>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="ydelser" class="band">
      <div class="wrap section stack gap-40">
        <h2 class="h2">Hvad kan jeg hjælpe med?</h2>
        <div class="grid">
          <div class="card-soft service">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>
            <h3>3D-print</h3>
            <p class="muted">Til projekter, droner, biler, indretning eller dit helt eget design. Kun din fantasi sætter grænsen.</p>
          </div>
          <div class="card-soft service">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></svg>
            <h3>Kopi af knækkede dele</h3>
            <p class="muted">Er en clips, et beslag eller en knap gået i stykker? Jeg tegner og printer en ny. Du betaler kun, hvis det lykkes.</p>
          </div>
          <div class="card-soft service">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l3.5-1 11-11-2.5-2.5-11 11z" /><path d="M14 5.5l2.5 2.5M3 21h18" /></svg>
            <h3>Tegneopgaver</h3>
            <p class="muted">Har du kun en skitse eller et mål på et stykke papir? Jeg laver 3D-tegningen, klar til print.</p>
            <NuxtLink to="/tegne-opgaver" class="more">Se pris og forløb →</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW -->
    <section class="wrap section stack gap-40">
      <h2 class="h2">Sådan foregår det</h2>
      <div class="steps">
        <div class="step">
          <span class="step-num">01</span>
          <h3>Skriv til mig</h3>
          <p class="muted">Send en fil, et billede eller bare en beskrivelse af, hvad du har brug for.</p>
        </div>
        <div class="step">
          <span class="step-num">02</span>
          <h3>Få et tilbud</h3>
          <p class="muted">Du får et gratis og uforpligtende tilbud med pris og materialevalg.</p>
        </div>
        <div class="step">
          <span class="step-num">03</span>
          <h3>Hent din print</h3>
          <p class="muted">Afhentning efter aftale i Holbæk, når printet er klar.</p>
        </div>
      </div>
      <div class="chips materials">
        <span class="chips-label">Materialer:</span>
        <span v-for="m in materials" :key="m" class="chip">{{ m }}</span>
        <span class="small">– andre kan skaffes</span>
      </div>
    </section>

    <!-- EXAMPLES -->
    <section id="eksempler" class="band-dark">
      <div class="wrap section stack gap-36">
        <div class="examples-head">
          <h2 class="h2">Fra værkstedet</h2>
          <NuxtLink to="/inspiration" class="strong-link">Se mere inspiration →</NuxtLink>
        </div>
        <div class="grid" style="--min: 260px">
          <div v-for="ex in examples" :key="ex.title" class="example">
            <div class="pic pic-dark ratio-1">
              <img v-if="ex.img" :src="ex.img" :alt="ex.alt" width="900" height="620" loading="lazy">
              <span v-else>{{ ex.title }}</span>
            </div>
            <h3>{{ ex.title }}</h3>
            <span class="example-sub">{{ ex.sub }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT + REVIEW -->
    <section id="om" class="wrap section about">
      <div class="pic about-pic">
        <img src="/img/mikkel.webp" width="612" height="612" alt="Mikkel, der står bag Holbæk 3D Print" loading="lazy">
      </div>
      <div class="about-text">
        <h2 class="h2">Hej, jeg hedder Mikkel</h2>
        <p class="about-p">Til daglig arbejder jeg med IT. I fritiden designer og printer jeg i 3D på en Snapmaker U1 og en Bambu Lab X1C. Holbæk 3D Print er til dig, der vil have glæde af 3D-print uden selv at købe udstyret. <NuxtLink to="/om-mig">Læs mere om mig →</NuxtLink></p>
        <figure class="review">
          <span class="stars" role="img" aria-label="5 stjerner">★★★★★</span>
          <blockquote>”Mikkel fik en halv komplet og godt ødelagt del, og alligevel lykkes det ham at genskabe en tro kopi. Prisen var meget fair.”</blockquote>
          <a :href="TRUSTPILOT_URL" target="_blank" rel="noopener" class="review-link">Læs alle anmeldelser på Trustpilot →</a>
        </figure>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="kontakt" class="wrap contact-section">
      <div class="contact">
        <div class="contact-main">
          <h2>Klar til at printe noget?</h2>
          <p>Skriv eller ring – tilbud er altid gratis og uforpligtende.</p>
          <a :href="MAILTO_TILBUD" class="btn btn-white">{{ EMAIL }}</a>
        </div>
        <div class="contact-info">
          <div><strong>Telefon</strong><a :href="PHONE_HREF">{{ PHONE }}</a><br>Hverdage efter kl. 16 · Weekend 10–18</div>
          <div><strong>Afhentning</strong>{{ ADDRESS }}<br>Efter aftale</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Holbæk 3D Print – lokal 3D-print og reservedele i Holbæk',
  description: 'Lokalt 3D-print i Holbæk: dine egne designs, kopier af knækkede plastdele og tegneopgaver. Gratis og uforpligtende tilbud.'
})

// Lydløs løkke uden kontroller. loop kræver, at playlist er sat til samme id.
const heroVideoSrc = `https://www.youtube-nocookie.com/embed/${HERO_YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_YOUTUBE_ID}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&enablejsapi=1`

// YouTube viser titel og afspilknapper de første sekunder. Videoen holdes derfor
// skjult (billedet ses bagved), indtil den spiller, og toner først frem bagefter.
const heroVideo = ref<HTMLIFrameElement | null>(null)
const videoVisible = ref(false)
const showVideo = ref(false)
const OVERLAY_DELAY_MS = 3000

function listenToVideo () {
  // Bed afspilleren om at sende statusbeskeder (YouTube IFrame API via postMessage)
  heroVideo.value?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'hero' }), '*')
}

function onVideoMessage (e: MessageEvent) {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || videoVisible.value) return
  let data: any
  try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data } catch { return }
  if (data?.info?.playerState === 1) {
    setTimeout(() => { videoVisible.value = true }, OVERLAY_DELAY_MS)
    window.removeEventListener('message', onVideoMessage)
  }
}

onMounted(() => {
  if (!HERO_YOUTUBE_ID) return
  // Respektér "reducer bevægelse": så vises kun billedet
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('message', onVideoMessage)
  // Iframen indsættes først efter hydrering, så load-hændelsen altid fanges
  showVideo.value = true
})
onBeforeUnmount(() => window.removeEventListener('message', onVideoMessage))

const materials = ['PLA', 'PLA Matte', 'PLA-Silk', 'PETG', 'TPU']

const examples = [
  { title: 'Raspberry Pi 4 kabinet', sub: 'Rød PLA', img: '/img/raspberry-pi-kabinet.webp', alt: '3D-printet Raspberry Pi 4 kabinet i rød PLA' },
  { title: 'Ny taskestrop-clips', sub: 'Erstatning for en knækket original', img: '/img/taskestrop-clips.webp', alt: 'Ny 3D-printet clips i lilla PLA på en rygsækstrop' },
  { title: 'Hundeposeholder', sub: 'Mit eget design – så posen ikke skal bæres i hånden', img: '/img/hundeposeholder.webp', alt: '3D-printet holder til hundeposer på en hundesnor' }
]
</script>

<style scoped>
.gap-40 { gap: 40px; }
.gap-36 { gap: 36px; }

/* Hero */
.hero {
  padding-top: 48px;
  padding-bottom: 72px;
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: center;
}
.hero-text {
  flex: 1 1 460px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.hero-title {
  font-weight: 700;
  font-size: clamp(40px, 5.5vw, 68px);
  line-height: 1.02;
  letter-spacing: -0.03em;
}
.hero-lead {
  font-size: 19px;
  line-height: 1.55;
  color: var(--ink-2);
  max-width: 520px;
}
.buttons { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-media { flex: 1 1 420px; min-width: 0; position: relative; }
.hero-pic { aspect-ratio: 4 / 3.4; border-radius: 28px; position: relative; }
/* 16:9-video skaleret til at dække 4:3,4-boksen (som object-fit: cover) */
.hero-video {
  position: absolute;
  top: 0;
  left: -25.56%;
  width: 151.12%;
  height: 100%;
  border: 0;
  pointer-events: none;
  /* Forstørret lidt, så YouTubes kanter/logo beskæres */
  transform: scale(1.2);
  opacity: 0;
  transition: opacity .8s ease;
}
.hero-video.visible { opacity: 1; }
.hero-note {
  position: absolute;
  left: -16px;
  bottom: -20px;
  background: var(--surface);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 10px 30px rgba(28, 27, 25, 0.12);
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: calc(100% - 16px);
}
.note-small { font-size: 13px; color: var(--ink-3); }
.note-big { font-family: var(--font-head); font-weight: 700; font-size: 17px; }

@media (max-width: 600px) {
  .hero { padding-top: 24px; padding-bottom: 64px; gap: 40px; }
  .hero-lead { font-size: 17px; }
  .hero-text, .hero-media { flex-basis: 100%; }
  .hero-note { left: 12px; }
}

/* Services */
.service { gap: 12px; }
.service h3 { font-size: 22px; }
.more { font-weight: 600; font-size: 15px; }

/* Materials */
.materials { padding-top: 8px; }

/* Examples */
.examples-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
}
.strong-link { font-weight: 600; }
.example { display: flex; flex-direction: column; gap: 12px; }
.example h3 { font-size: 18px; }
.example-sub { font-size: 14px; color: var(--on-dark-3); }

/* About */
.about {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: center;
}
.about-pic {
  flex: 0 1 320px;
  aspect-ratio: 1 / 1;
  border-radius: 999px;
}
.about-text {
  flex: 1 1 460px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.about-p { font-size: 18px; line-height: 1.6; color: var(--ink-2); }
.review {
  margin: 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.stars { color: var(--accent); font-size: 18px; letter-spacing: 2px; }
.review blockquote { margin: 0; font-size: 16px; line-height: 1.5; }
.review-link { font-size: 14px; font-weight: 600; }

@media (max-width: 600px) {
  .about-pic { flex-basis: 240px; margin: 0 auto; }
}

/* Contact */
.contact-section { padding-bottom: 80px; }
.contact {
  background: var(--accent);
  color: #FFFFFF;
  border-radius: 32px;
  padding: 56px 48px;
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: space-between;
}
.contact-main {
  flex: 1 1 380px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.contact-main h2 { font-size: 44px; line-height: 1.05; letter-spacing: -0.02em; }
.contact-main p { font-size: 18px; line-height: 1.55; }
.contact-main .btn { align-self: flex-start; overflow-wrap: anywhere; }
.contact-info {
  flex: 1 1 300px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 16px;
  line-height: 1.5;
}
.contact-info strong { display: block; }
.contact-info a { color: #FFFFFF; }

@media (max-width: 600px) {
  .contact { padding: 36px 24px; border-radius: 28px; }
  .contact-main h2 { font-size: 34px; }
}
</style>
