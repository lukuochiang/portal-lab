<script setup lang="ts">
import type { AIProduct } from '@/types'
import ProductCard from './ProductCard.vue'

defineProps<{ items: AIProduct[] }>()
</script>

<template>
  <div class="product-grid">
    <ProductCard v-for="product in items" :key="product.id" :product="product" />
  </div>
</template>
