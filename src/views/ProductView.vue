<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import ProductGrid from '@/components/ProductGrid.vue'
import ProductMark from '@/components/ProductMark.vue'
import { categoryLabel } from '@/data/categories'
import { findProduct, products } from '@/data/products'
import { applySeo } from '@/utils/seo'

const props = defineProps<{ slug: string }>()

const product = computed(() => findProduct(props.slug))
const added = computed(() =>
  product.value?.addedAt
    ? new Date(`${product.value.addedAt}T00:00:00`).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : '',
)
const related = computed(() => {
  if (!product.value) return []
  return products
    .filter(
      (item) =>
        item.slug !== product.value?.slug &&
        item.category.some((category) => product.value?.category.includes(category)),
    )
    .slice(0, 3)
})

watchEffect(() => {
  if (product.value) {
    applySeo({
      title: `${product.value.name} — AI Product on Dots`,
      description: product.value.description,
      path: `/product/${product.value.slug}`,
    })
  } else {
    applySeo({ title: 'Product Not Found', path: `/product/${props.slug}` })
  }
})
</script>

<template>
  <article v-if="product" class="detail shell">
    <RouterLink to="/#explore" class="back-link">
      <span aria-hidden="true">←</span> All products
    </RouterLink>

    <header class="detail__hero">
      <ProductMark :product="product" size="lg" />
      <div class="detail__intro">
        <p class="eyebrow">{{ categoryLabel(product.category[0]) }} / Product</p>
        <h1>{{ product.name }}</h1>
        <p class="detail__description">{{ product.description }}</p>
        <div class="detail__actions">
          <a
            class="button button--primary"
            :href="product.website"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit official website <span aria-hidden="true">↗</span>
          </a>
          <span v-if="added" class="detail__added">Added {{ added }}</span>
        </div>
      </div>
    </header>

    <div class="detail__panels">
      <section v-if="product.features?.length" class="panel">
        <h2>Key features</h2>
        <ul class="feature-list">
          <li v-for="feature in product.features" :key="feature">
            <span class="feature-list__dot" aria-hidden="true"></span>
            {{ feature }}
          </li>
        </ul>
      </section>

      <section class="panel">
        <h2>Categories</h2>
        <div class="tag-list">
          <RouterLink
            v-for="category in product.category"
            :key="category"
            :to="{ path: '/', query: { category }, hash: '#explore' }"
            class="tag"
          >
            {{ categoryLabel(category) }}
          </RouterLink>
        </div>
      </section>

      <section v-if="product.platforms?.length" class="panel">
        <h2>Available on</h2>
        <p class="panel__text">{{ product.platforms.join(' · ') }}</p>
      </section>
    </div>

    <section v-if="related.length" class="detail__related">
      <div class="section__head">
        <div>
          <p class="eyebrow">Nearby dots</p>
          <h2 class="section__title">Related products</h2>
        </div>
      </div>
      <ProductGrid :items="related" />
    </section>
  </article>

  <section v-else class="not-found shell">
    <p class="eyebrow">404 / Unknown product</p>
    <h1>That dot is not on the map.</h1>
    <p>We could not find a product at this address.</p>
    <RouterLink to="/#explore" class="button button--primary">Browse all products</RouterLink>
  </section>
</template>
