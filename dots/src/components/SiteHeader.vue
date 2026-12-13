<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const { choice, cycle, label } = useTheme()
const menuOpen = ref(false)
const route = useRoute()

watch(() => route.fullPath, () => (menuOpen.value = false))
</script>

<template>
  <header class="site-header">
    <div class="shell site-header__inner">
      <RouterLink to="/" class="wordmark" aria-label="Dots home">
        Dots<span class="wordmark__dot">.</span>
      </RouterLink>

      <nav class="site-nav" :class="{ 'site-nav--open': menuOpen }" aria-label="Main navigation">
        <RouterLink to="/" exact-active-class="is-active">Discover</RouterLink>
        <RouterLink to="/skills">Skills</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#categories' }">Categories</RouterLink>
        <RouterLink to="/submit">Submit a Product</RouterLink>
      </nav>

      <div class="site-header__actions">
        <RouterLink
          :to="{ path: '/', hash: '#explore' }"
          class="icon-button"
          aria-label="Search products"
          title="Search products"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" stroke-width="1.6" />
            <path
              d="m15.6 15.6 4.2 4.2"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </RouterLink>

        <button
          class="icon-button"
          type="button"
          :aria-label="label()"
          :title="label()"
          @click="cycle"
        >
          <svg v-if="choice === 'system'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3.5" y="5" width="17" height="12" rx="2" stroke="currentColor" stroke-width="1.5" />
            <path d="M9 20h6M12 17v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <svg v-else-if="choice === 'light'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5" />
            <path
              d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 14.5A8.4 8.4 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <button
          class="icon-button site-header__menu"
          type="button"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 8h16M4 16h16"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>
