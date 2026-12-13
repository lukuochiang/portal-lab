<script setup lang="ts">
import { categories } from '@/data/categories'
import { products } from '@/data/products'

const countFor = (id: string) => products.filter((product) => product.category.includes(id)).length
</script>

<template>
  <div class="category-grid">
    <RouterLink
      v-for="(category, index) in categories"
      :key="category.id"
      class="category-card"
      :to="{ path: '/', query: { category: category.id }, hash: '#explore' }"
    >
      <span class="category-card__index">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="category-card__dot" aria-hidden="true"></span>
      <h3 class="category-card__title">{{ category.label }}</h3>
      <p class="category-card__desc">{{ category.description }}</p>
      <span class="category-card__meta">
        {{ countFor(category.id) }} products
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12h13m-5.5-5.5L18 12l-5.5 5.5"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </RouterLink>
  </div>
</template>
