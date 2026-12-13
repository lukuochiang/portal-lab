<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { applySeo } from '@/utils/seo'

const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    if (!route.meta.title) return
    applySeo({
      title: route.meta.title,
      description: route.meta.description,
      path: route.path,
    })
  },
  { immediate: true },
)
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <RouterView />
  </main>
  <SiteFooter />
</template>
