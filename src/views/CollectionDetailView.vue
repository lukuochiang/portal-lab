<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import SkillGrid from '@/components/SkillGrid.vue'
import { findSkill, findSkillCollection } from '@/data/skills'
import type { Skill } from '@/types'
import { applySeo } from '@/utils/seo'

const props = defineProps<{ slug: string }>()
const collection = computed(() => findSkillCollection(props.slug))
const items = computed<Skill[]>(
  () =>
    collection.value?.skills
      .map((slug) => findSkill(slug))
      .filter((skill): skill is Skill => Boolean(skill)) ?? [],
)

watchEffect(() => {
  if (collection.value) {
    applySeo({
      title: `${collection.value.title} — Dots Collections`,
      description: collection.value.description,
      path: `/collections/${collection.value.slug}`,
    })
  } else {
    applySeo({ title: 'Collection Not Found', path: `/collections/${props.slug}` })
  }
})
</script>

<template>
  <div v-if="collection" class="collection-detail shell">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <RouterLink to="/">首页</RouterLink>
      <span>/</span>
      <RouterLink to="/collections">专题合集</RouterLink>
      <span>/</span>
      <span>{{ collection.title }}</span>
    </nav>

    <header class="collection-detail__head">
      <p class="eyebrow">Collection / {{ items.length }} skills</p>
      <h1>{{ collection.title }}<span class="hero__period">.</span></h1>
      <p class="collection-detail__en">{{ collection.en }}</p>
      <p class="collection-detail__desc">{{ collection.description }}</p>
    </header>

    <section class="section" aria-label="专题包含的技能">
      <div class="section__head">
        <div>
          <p class="eyebrow">In this collection</p>
          <h2 class="section__title">包含技能</h2>
        </div>
        <p class="section__aside">共 {{ items.length }} 项</p>
      </div>
      <SkillGrid :items="items" />
      <RouterLink to="/collections" class="back-link collection-detail__back">
        <span aria-hidden="true">←</span> 返回全部专题
      </RouterLink>
    </section>
  </div>

  <section v-else class="not-found shell">
    <p class="eyebrow">404 / Unknown collection</p>
    <h1>这个专题不在目录里。</h1>
    <RouterLink to="/collections" class="button button--primary">浏览全部专题</RouterLink>
  </section>
</template>
