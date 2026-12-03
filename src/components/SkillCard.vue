<script setup lang="ts">
import type { Skill } from '@/types'
import { skillCategoryLabel } from '@/data/skills'

const props = withDefaults(defineProps<{ skill: Skill; index?: number }>(), { index: undefined })
</script>

<template>
  <article class="skill-card">
    <RouterLink class="skill-card__link" :to="`/skills/${props.skill.slug}`">
      <div class="skill-card__top">
        <span class="skill-card__type">{{ props.skill.type }}</span>
        <span v-if="props.index !== undefined" class="skill-card__index">
          NO.{{ String(props.index + 1).padStart(2, '0') }}
        </span>
      </div>
      <p class="skill-card__category">{{ skillCategoryLabel(props.skill.category) }}</p>
      <h3 class="skill-card__title">{{ props.skill.title }}</h3>
      <p class="skill-card__tagline">{{ props.skill.tagline }}</p>
      <div class="skill-card__chips">
        <span v-for="scenario in props.skill.scenarios.slice(0, 2)" :key="scenario" class="chip chip--scenario">
          {{ scenario }}
        </span>
        <span v-for="tool in props.skill.tools.slice(0, 2)" :key="tool" class="chip chip--tool">
          {{ tool }}
        </span>
      </div>
      <div class="skill-card__foot">
        <span class="skill-card__difficulty"><span aria-hidden="true"></span>{{ props.skill.difficulty }}</span>
        <span class="skill-card__demo">示例内容</span>
        <span class="skill-card__arrow" aria-hidden="true">↗</span>
      </div>
    </RouterLink>
  </article>
</template>
