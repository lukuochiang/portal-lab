<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CategoryFilter from '@/components/CategoryFilter.vue'
import CategoryGrid from '@/components/CategoryGrid.vue'
import DotField from '@/components/DotField.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import SearchField from '@/components/SearchField.vue'
import SkillGrid from '@/components/SkillGrid.vue'
import { categories, categoryLabel } from '@/data/categories'
import { featuredProducts, products } from '@/data/products'
import { skillCollections, skills } from '@/data/skills'

const route = useRoute()
const router = useRouter()
const featuredSkills = skills.filter((skill) => skill.featured).slice(0, 3)

const term = ref('')
const selectedCategory = ref('all')
const sort = ref<'featured' | 'recent' | 'name'>('featured')
const visibleCount = ref(9)

const popular = [
  { label: 'AI Assistant', category: 'ai-assistants' },
  { label: 'AI Search', category: 'ai-search' },
  { label: 'AI Coding', category: 'ai-coding' },
  { label: 'AI Agents', category: 'ai-agents' },
]

const filtered = computed(() => {
  const query = term.value.trim().toLowerCase()
  const matches = products.filter((product) => {
    const haystack = [
      product.name,
      product.description,
      ...product.category.map(categoryLabel),
    ]
      .join(' ')
      .toLowerCase()
    const matchesQuery = !query || haystack.includes(query)
    const matchesCategory =
      selectedCategory.value === 'all' || product.category.includes(selectedCategory.value)
    return matchesQuery && matchesCategory
  })

  return matches.sort((a, b) => {
    if (sort.value === 'name') return a.name.localeCompare(b.name)
    const aDate = a.addedAt ?? ''
    const bDate = b.addedAt ?? ''
    if (sort.value === 'recent') return bDate.localeCompare(aDate)
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || bDate.localeCompare(aDate)
  })
})

const visibleProducts = computed(() => filtered.value.slice(0, visibleCount.value))
const hasMore = computed(() => filtered.value.length > visibleCount.value)

watch(
  () => route.query,
  (query) => {
    term.value = typeof query.q === 'string' ? query.q : ''
    const category = typeof query.category === 'string' ? query.category : 'all'
    selectedCategory.value = categories.some((item) => item.id === category) ? category : 'all'
  },
  { immediate: true },
)

watch([term, selectedCategory, sort], () => (visibleCount.value = 9))

function onCategoryChange(category: string) {
  selectedCategory.value = category
  void goToExplore()
}

async function goToExplore() {
  const query = term.value.trim()
  const category = selectedCategory.value
  await router.push({
    path: '/',
    query: {
      ...(query ? { q: query } : {}),
      ...(category !== 'all' ? { category } : {}),
    },
    hash: '#explore',
  })
  await nextTick()
  document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function applyPopular(category: string) {
  term.value = ''
  selectedCategory.value = category
  void goToExplore()
}

function resetFilters() {
  term.value = ''
  selectedCategory.value = 'all'
  sort.value = 'featured'
}
</script>

<template>
  <div class="home">
    <section class="hero shell" aria-labelledby="hero-title">
      <div class="hero__copy">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> AI product discovery</p>
        <h1 id="hero-title" class="hero__title">
          Discover the AI<br />
          <span class="hero__title-accent">universe<span class="hero__period">.</span></span>
        </h1>
        <p class="hero__lead">
          Explore the tools, assistants, and intelligent applications shaping the future.
        </p>
        <SearchField
          v-model="term"
          id="hero-search"
          size="hero"
          placeholder="Search AI products…"
          @submit="goToExplore"
        />
        <div class="hero__popular">
          <span class="hero__popular-label">Popular</span>
          <button
            v-for="item in popular"
            :key="item.label"
            type="button"
            @click="applyPopular(item.category)"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
      <DotField />
    </section>

    <section id="featured" class="section shell" aria-labelledby="featured-title">
      <div class="section__head">
        <div>
          <p class="eyebrow">01 / Featured</p>
          <h2 id="featured-title" class="section__title">Selected dots</h2>
        </div>
        <RouterLink :to="{ path: '/', hash: '#explore' }" class="text-link">
          View all products
          <span aria-hidden="true">↗</span>
        </RouterLink>
      </div>
      <ProductGrid :items="featuredProducts" />
    </section>

    <section id="categories" class="section section--tinted" aria-labelledby="categories-title">
      <div class="shell">
        <div class="section__head">
          <div>
            <p class="eyebrow">02 / Categories</p>
            <h2 id="categories-title" class="section__title">Find your direction</h2>
          </div>
          <p class="section__aside">Eight constellations. Pick one and keep exploring.</p>
        </div>
        <CategoryGrid />
      </div>
    </section>

    <section id="skills" class="section shell" aria-labelledby="skills-title">
      <div class="section__head">
        <div>
          <p class="eyebrow">03 / Skills</p>
          <h2 id="skills-title" class="section__title">From tools to practice</h2>
          <p class="section__aside">Discover practical skills, workflows and step-by-step guides.</p>
        </div>
        <RouterLink to="/skills" class="text-link">Open skills <span aria-hidden="true">↗</span></RouterLink>
      </div>
      <SkillGrid :items="featuredSkills" />
      <div class="skills-preview__collections">
        <span>按目标组织</span>
        <RouterLink v-for="collection in skillCollections.slice(0, 3)" :key="collection.slug" :to="`/collections/${collection.slug}`">
          {{ collection.title }} <span aria-hidden="true">↗</span>
        </RouterLink>
      </div>
    </section>

    <section id="explore" class="section shell" aria-labelledby="explore-title">
      <div class="section__head">
        <div>
          <p class="eyebrow">04 / Explore</p>
          <h2 id="explore-title" class="section__title">The whole universe</h2>
        </div>
        <p class="section__aside">Search, filter and sort the full directory.</p>
      </div>

      <div class="explore__toolbar">
        <SearchField
          v-model="term"
          id="explore-search"
          placeholder="Search by name or description…"
          @submit="goToExplore"
        />
        <label class="sort-control">
          <span>Sort</span>
          <select v-model="sort" aria-label="Sort products">
            <option value="featured">Featured first</option>
            <option value="recent">Recently added</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
      </div>

      <CategoryFilter :model-value="selectedCategory" @update:model-value="onCategoryChange" />

      <div class="explore__status">
        <span><strong>{{ filtered.length }}</strong> products</span>
        <span>
          {{ sort === 'featured' ? 'Curated order' : sort === 'recent' ? 'Recently added' : 'A–Z' }}
        </span>
      </div>

      <ProductGrid v-if="filtered.length" :items="visibleProducts" />
      <div v-else class="empty-state">
        <span class="empty-state__dot" aria-hidden="true"></span>
        <h3>No dots found</h3>
        <p>Try another search term or clear the filters.</p>
        <button type="button" class="button button--ghost" @click="resetFilters">Clear filters</button>
      </div>

      <div v-if="hasMore" class="explore__more">
        <button type="button" class="button button--ghost" @click="visibleCount += 9">
          Show more products
        </button>
      </div>
    </section>
  </div>
</template>
