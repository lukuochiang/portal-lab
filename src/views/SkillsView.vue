<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SearchField from '@/components/SearchField.vue'
import SkillGrid from '@/components/SkillGrid.vue'
import { skillCategories, skillCategoryLabel, skills } from '@/data/skills'
import type { SkillDifficulty } from '@/types'

const route = useRoute()
const router = useRouter()

const term = ref('')
const selectedCategory = ref('all')
const scenario = ref('all')
const tool = ref('all')
const difficulty = ref<'all' | SkillDifficulty>('all')
const type = ref('all')
const sort = ref<'curated' | 'title' | 'difficulty'>('curated')
const showFilters = ref(false)
const popularSearches = ['会议记录', '提示词', 'CSS', '表格']
const featuredIndex = skills.filter((skill) => skill.featured).slice(0, 5)

const zhSort = (a: string, b: string) => a.localeCompare(b, 'zh-CN')
const scenarios = [...new Set(skills.flatMap((skill) => skill.scenarios))].sort(zhSort)
const tools = [...new Set(skills.flatMap((skill) => skill.tools))].sort(zhSort)
const types = [...new Set(skills.map((skill) => skill.type))].sort(zhSort)
const difficultyOrder: Record<SkillDifficulty, number> = { 入门: 0, 进阶: 1, 深入: 2 }

const activeFilters = computed(
  () => [scenario.value, tool.value, difficulty.value, type.value].filter((value) => value !== 'all').length,
)

const filtered = computed(() => {
  const query = term.value.trim().toLowerCase()
  const matches = skills.filter((skill) => {
    const haystack = [
      skill.title,
      skill.tagline,
      skill.overview,
      skill.type,
      skillCategoryLabel(skill.category),
      ...skill.scenarios,
      ...skill.tools,
    ]
      .join(' ')
      .toLowerCase()
    return (
      (!query || haystack.includes(query)) &&
      (selectedCategory.value === 'all' || skill.category === selectedCategory.value) &&
      (scenario.value === 'all' || skill.scenarios.includes(scenario.value)) &&
      (tool.value === 'all' || skill.tools.includes(tool.value)) &&
      (difficulty.value === 'all' || skill.difficulty === difficulty.value) &&
      (type.value === 'all' || skill.type === type.value)
    )
  })

  return matches.sort((a, b) => {
    if (sort.value === 'title') return zhSort(a.title, b.title)
    if (sort.value === 'difficulty') return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
    return skills.indexOf(a) - skills.indexOf(b)
  })
})

watch(
  () => route.query.q,
  (query) => (term.value = typeof query === 'string' ? query : ''),
  { immediate: true },
)

watch(
  () => route.query.category,
  (query) => {
    selectedCategory.value =
      typeof query === 'string' && skillCategories.some((category) => category.id === query)
        ? query
        : 'all'
  },
  { immediate: true },
)

function onCategoryChange(category: string) {
  selectedCategory.value = category
  const query = term.value.trim()
  void router.replace({
    path: '/skills',
    query: {
      ...(query ? { q: query } : {}),
      ...(category !== 'all' ? { category } : {}),
    },
  })
}

function resetFilters() {
  term.value = ''
  selectedCategory.value = 'all'
  scenario.value = 'all'
  tool.value = 'all'
  difficulty.value = 'all'
  type.value = 'all'
  sort.value = 'curated'
}

function submitSearch() {
  const query = term.value.trim()
  void router.replace({
    path: '/skills',
    query: {
      ...(query ? { q: query } : {}),
      ...(selectedCategory.value !== 'all' ? { category: selectedCategory.value } : {}),
    },
  })
}

function quickSearch(value: string) {
  term.value = value
  submitSearch()
}
</script>

<template>
  <div class="skills-page shell">
    <header class="skills-hero">
      <div class="skills-hero__copy">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> Skills / 技能目录</p>
        <h1>Learn a skill.<br />Get things done<span class="hero__period">.</span></h1>
        <p class="skills-hero__lead">Discover practical skills, workflows, and guides for your everyday work.</p>
        <p class="skills-hero__cn">发现实用技能与工作流，把想做的事一步步完成。</p>
        <SearchField
          v-model="term"
          id="skill-search"
          size="hero"
          placeholder="搜索技能、工具或你想完成的事…"
          @submit="submitSearch"
        />
        <div class="hero__popular">
          <span class="hero__popular-label">热门查找</span>
          <button v-for="item in popularSearches" :key="item" type="button" @click="quickSearch(item)">
            {{ item }}
          </button>
        </div>
      </div>
      <div class="skill-index">
        <div class="skill-index__head">
          <h2>精选索引 / INDEX</h2>
          <span>13 ENTRIES</span>
        </div>
        <ol>
          <li v-for="(skill, index) in featuredIndex" :key="skill.id">
            <RouterLink :to="`/skills/${skill.slug}`">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              <span>{{ skill.title }}</span>
              <span aria-hidden="true">↗</span>
            </RouterLink>
          </li>
        </ol>
        <a href="#skills-directory" class="skill-index__more">浏览完整目录 <span aria-hidden="true">→</span></a>
      </div>
    </header>

    <section id="skills-directory" class="section skills-directory" aria-labelledby="skills-directory-title">
      <div class="section__head">
        <div>
          <p class="eyebrow">01 / Explore skills</p>
          <h2 id="skills-directory-title" class="section__title">从具体问题开始</h2>
          <p class="section__aside">按关键词、场景、工具或内容类型组合查找。所有条件都可以随时清除。</p>
        </div>
        <RouterLink to="/collections" class="text-link">查看专题 <span aria-hidden="true">↗</span></RouterLink>
      </div>

      <div class="quick-categories" role="group" aria-label="快速分类">
        <button
          v-for="category in [{ id: 'all', label: '全部' }, ...skillCategories]"
          :key="category.id"
          type="button"
          class="quick-categories__chip"
          :class="{ 'is-selected': selectedCategory === category.id }"
          :aria-pressed="selectedCategory === category.id"
          @click="onCategoryChange(category.id)"
        >
          {{ category.label }}
        </button>
      </div>

      <div class="filter-bar">
        <button
          type="button"
          class="filter-bar__toggle"
          :aria-expanded="showFilters"
          @click="showFilters = !showFilters"
        >
          {{ showFilters ? '收起筛选条件' : `展开筛选条件（${activeFilters} 项已选）` }}
          <span aria-hidden="true">{{ showFilters ? '−' : '+' }}</span>
        </button>
        <label class="sort-control">
          <span>Sort</span>
          <select v-model="sort" aria-label="技能排序">
            <option value="curated">编辑顺序</option>
            <option value="title">标题 A–Z</option>
            <option value="difficulty">由易到难</option>
          </select>
        </label>
      </div>

      <div v-if="showFilters" class="filter-panel">
        <label>
          <span>使用场景</span>
          <select v-model="scenario">
            <option value="all">全部场景</option>
            <option v-for="item in scenarios" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
        <label>
          <span>适用工具</span>
          <select v-model="tool">
            <option value="all">全部工具</option>
            <option v-for="item in tools" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
        <label>
          <span>难度</span>
          <select v-model="difficulty">
            <option value="all">全部难度</option>
            <option value="入门">入门</option>
            <option value="进阶">进阶</option>
            <option value="深入">深入</option>
          </select>
        </label>
        <label>
          <span>内容类型</span>
          <select v-model="type">
            <option value="all">全部类型</option>
            <option v-for="item in types" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
      </div>

      <div class="explore__status">
        <span><strong>{{ filtered.length }}</strong> 项结果</span>
        <button v-if="activeFilters || selectedCategory !== 'all' || term" type="button" class="clear-link" @click="resetFilters">
          清除全部筛选
        </button>
      </div>

      <SkillGrid v-if="filtered.length" :items="filtered" />
      <div v-else class="empty-state">
        <span class="empty-state__dot" aria-hidden="true"></span>
        <h3>没有匹配的技能</h3>
        <p>换一个关键词，或清除筛选条件再试。</p>
        <button type="button" class="button button--ghost" @click="resetFilters">清除筛选</button>
      </div>

      <p class="skills-note">
        内容说明：当前技能条目为编辑整理的示例内容，用于验证数据结构与排版；资料来源链接指向官方文档，正式发布前请逐条核实。
      </p>

      <div class="skills-cta">
        <div>
          <p class="eyebrow">Contribute</p>
          <h2>有一项技能值得分享？</h2>
          <p>把你实际用过、能说清步骤的方法整理成条目，让更多人照着做完。</p>
        </div>
        <RouterLink to="/submit-skill" class="button button--primary">提交技能 <span aria-hidden="true">↗</span></RouterLink>
      </div>
    </section>
  </div>
</template>
