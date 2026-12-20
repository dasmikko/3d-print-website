<template>
  <div>
    <SiteHeader />
    <main class="wrap intro error">
      <span class="eyebrow">Fejl {{ error?.statusCode }}</span>
      <h1 class="h1">{{ error?.statusCode === 404 ? 'Siden findes ikke' : 'Noget gik galt' }}</h1>
      <p class="lead">Prøv forsiden – eller skriv til mig, hvis du ikke kan finde det, du leder efter.</p>
      <div><NuxtLink to="/" class="btn btn-accent" @click.prevent="clearError({ redirect: '/' })">Til forsiden</NuxtLink></div>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
useSeoMeta({ title: 'Siden findes ikke – Holbæk 3D Print', robots: 'noindex' })
</script>

<style scoped>
.error { min-height: 50vh; padding-bottom: 80px; }
</style>
