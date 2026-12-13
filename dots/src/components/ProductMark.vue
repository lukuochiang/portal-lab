<script setup lang="ts">
import type { AIProduct } from '@/types'

withDefaults(defineProps<{ product: AIProduct; size?: 'sm' | 'md' | 'lg' }>(), {
  size: 'md',
})
</script>

<template>
  <span
    class="product-mark"
    :class="`product-mark--${size}`"
    :style="{ '--mark-accent': product.accent }"
    aria-hidden="true"
  >
    <span class="product-mark__glyph">{{ product.mark }}</span>
  </span>
</template>
