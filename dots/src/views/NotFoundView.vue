<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found shell">
    <p class="eyebrow">404 / Lost in space</p>
    <h1>This dot is not on the map.</h1>
    <p>The page you were looking for does not exist or has moved.</p>
    <RouterLink to="/" class="button button--primary">Back to Dots</RouterLink>
  </section>
</template>
