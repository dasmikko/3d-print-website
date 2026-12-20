<template>
  <section class="wrap cta-section">
    <div class="cta">
      <div class="cta-text">
        <h2>{{ title }}</h2>
        <p>
          <slot />
        </p>
      </div>
      <a :href="href" class="btn btn-white">{{ button }}</a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { MAILTO_TILBUD } from '~/utils/contact'

withDefaults(defineProps<{ title: string, button?: string, href?: string }>(), {
  button: 'Skriv en mail',
  href: MAILTO_TILBUD
})
</script>

<style scoped>
.cta-section { padding-bottom: 80px; }
.cta {
  background: var(--accent);
  color: #FFFFFF;
  border-radius: 32px;
  padding: 48px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
  justify-content: space-between;
}
.cta-text {
  flex: 1 1 380px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
h2 { font-size: 36px; line-height: 1.1; letter-spacing: -0.02em; }
p { font-size: 17px; line-height: 1.5; }
.btn { padding: 16px 26px; }

@media (max-width: 600px) {
  .cta { padding: 32px 24px; border-radius: 28px; }
  h2 { font-size: 30px; }
}
</style>
