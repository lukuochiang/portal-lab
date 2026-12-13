<script setup lang="ts">
import type { AIProduct } from '@/types'
import { categoryLabel } from '@/data/categories'
import ProductMark from './ProductMark.vue'

defineProps<{ product: AIProduct }>()
</script>

<template>
  <article class="product-card">
    <RouterLink class="product-card__link" :to="`/product/${product.slug}`">
      <div class="product-card__head">
        <ProductMark :product="product" />
        <span v-if="product.featured" class="product-card__badge">Featured</span>
      </div>
      <h3 class="product-card__name">{{ product.name }}</h3>
      <p class="product-card__desc">{{ product.description }}</p>
    </RouterLink>
    <div class="product-card__foot">
      <span class="product-card__category">{{ categoryLabel(product.category[0]) }}</span>
      <a
        class="product-card__external"
        :href="product.website"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Visit ${product.name} official website`"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 17 17 7M8.5 7H17v8.5"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </a>
    </div>
  </article>
</template>
