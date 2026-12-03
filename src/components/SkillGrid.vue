<script setup lang="ts">
import type { Skill } from '@/types'
import SkillCard from './SkillCard.vue'

defineProps<{ items: Skill[] }>()
</script>

<template>
  <div class="skill-grid">
    <SkillCard v-for="(skill, index) in items" :key="skill.id" :skill="skill" :index="index" />
  </div>
</template>
