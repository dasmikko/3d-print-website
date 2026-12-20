<template>
  <section class="wrap intro">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h1 class="h1">{{ title }}</h1>
    <p class="lead">
      <slot />
    </p>
  </section>
</template>

<script setup lang="ts">
defineProps<{ eyebrow: string, title: string }>()
</script>
