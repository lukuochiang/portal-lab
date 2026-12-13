<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { infoPages } from '@/data/pages'
import { applySeo } from '@/utils/seo'

const props = defineProps<{ page: string }>()
const content = computed(() => infoPages[props.page])
const isInternal = (href: string) => href.startsWith('/')

watchEffect(() => {
  if (!content.value) return
  applySeo({ title: `${content.value.eyebrow} — Dots`, description: content.value.intro, path: `/${props.page}` })
})
</script>

<template>
  <article v-if="content" class="info shell">
    <RouterLink to="/" class="back-link"><span aria-hidden="true">←</span> Back to Dots</RouterLink>
    <p class="eyebrow">{{ content.eyebrow }}</p>
    <h1 class="info__title">{{ content.title }}</h1>
    <p class="info__intro">{{ content.intro }}</p>

    <div class="info__sections">
      <section v-for="section in content.sections" :key="section.heading">
        <h2>{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <ul v-if="section.items?.length">
          <li v-for="item in section.items" :key="item">
            <span class="feature-list__dot" aria-hidden="true"></span>
            {{ item }}
          </li>
        </ul>
      </section>
    </div>

    <div v-if="props.page === 'submit'" class="info__cross">
      <p class="eyebrow">Also on Dots</p>
      <p>想分享的是一个方法或工作流？到技能提交页生成结构化条目。</p>
      <RouterLink to="/submit-skill" class="text-link">提交技能 <span aria-hidden="true">↗</span></RouterLink>
    </div>

    <div v-if="content.action" class="info__action">
      <RouterLink v-if="isInternal(content.action.href)" :to="content.action.href" class="button button--primary">
        {{ content.action.label }} <span aria-hidden="true">↗</span>
      </RouterLink>
      <a
        v-else
        class="button button--primary"
        :href="content.action.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ content.action.label }} <span aria-hidden="true">↗</span>
      </a>
      <span v-if="content.action.note" class="info__action-note">{{ content.action.note }}</span>
    </div>
  </article>

  <section v-else class="not-found shell">
    <p class="eyebrow">404 / Lost in space</p>
    <h1>This page does not exist.</h1>
    <RouterLink to="/" class="button button--primary">Back to Dots</RouterLink>
  </section>
</template>
