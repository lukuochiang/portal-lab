<script setup lang="ts">
import { findSkill, skillCollections } from '@/data/skills'

const skillTitles = (slugs: string[]) =>
  slugs.map((slug) => findSkill(slug)?.title).filter((title): title is string => Boolean(title))
</script>

<template>
  <div class="collections-page shell">
    <header class="page-hero">
      <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> Collections / 专题合集</p>
      <h1>围绕一个目标，<br />找齐需要的技能<span class="hero__period">.</span></h1>
      <p class="page-hero__lead">每个专题由已收录的技能组成，数量随内容更新而变化。不按工具堆清单，而是围绕一件想完成的事组织技能。</p>
    </header>

    <section class="section" aria-label="专题列表">
      <div class="collection-list">
        <RouterLink
          v-for="(collection, index) in skillCollections"
          :key="collection.slug"
          class="collection-row"
          :to="`/collections/${collection.slug}`"
        >
          <span class="collection-row__no">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="collection-row__main">
            <p class="collection-row__en">{{ collection.en }}</p>
            <h2>{{ collection.title }}</h2>
            <p class="collection-row__desc">{{ collection.description }}</p>
            <ul class="collection-row__items">
              <li v-for="title in skillTitles(collection.skills)" :key="title">{{ title }}</li>
            </ul>
          </div>
          <span class="collection-row__foot">{{ collection.skills.length }} 项技能 <span aria-hidden="true">↗</span></span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
