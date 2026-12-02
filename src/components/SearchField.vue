<script setup lang="ts">
withDefaults(
  defineProps<{ id?: string; placeholder?: string; size?: 'hero' | 'compact' }>(),
  {
    id: 'product-search',
    placeholder: 'Search products, categories, ideas…',
    size: 'compact',
  },
)

const model = defineModel<string>({ default: '' })
defineEmits<{ submit: [] }>()
</script>

<template>
  <form
    class="search-field"
    :class="`search-field--${size}`"
    role="search"
    @submit.prevent="$emit('submit')"
  >
    <svg class="search-field__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" stroke-width="1.7" />
      <path d="m15.6 15.6 4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
    </svg>
    <input
      :id="id"
      v-model="model"
      type="search"
      autocomplete="off"
      autocapitalize="off"
      autocorrect="off"
      spellcheck="false"
      :placeholder="placeholder"
      aria-label="Search AI products"
    />
    <button class="search-field__submit" type="submit" aria-label="Submit search">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 12h13m-5.5-5.5L18 12l-5.5 5.5"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </form>
</template>
