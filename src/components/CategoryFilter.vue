<script setup lang="ts">
import { categories } from '@/data/categories'
import { products } from '@/data/products'

const model = defineModel<string>({ default: 'all' })
const options = [{ id: 'all', label: 'All products' }, ...categories]
const countFor = (id: string) =>
  id === 'all' ? products.length : products.filter((product) => product.category.includes(id)).length
</script>

<template>
  <div class="category-filter" role="group" aria-label="Filter by category">
    <button
      v-for="option in options"
      :key="option.id"
      class="category-filter__chip"
      :class="{ 'is-selected': model === option.id }"
      type="button"
      :aria-pressed="model === option.id"
      @click="model = option.id"
    >
      {{ option.label }}
      <span>{{ countFor(option.id) }}</span>
    </button>
  </div>
</template>
