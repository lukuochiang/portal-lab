<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import CodeBlock from '@/components/CodeBlock.vue'
import SkillGrid from '@/components/SkillGrid.vue'
import { findSkill, skillCategoryLabel, skills } from '@/data/skills'
import { applySeo } from '@/utils/seo'

const props = defineProps<{ slug: string }>()

const skill = computed(() => findSkill(props.slug))
const related = computed(() =>
  skill.value
    ? skills.filter((item) => item.slug !== skill.value?.slug && item.category === skill.value?.category).slice(0, 3)
    : [],
)

const toc = [
  { id: 'overview', no: '00', label: '这条技能解决什么' },
  { id: 'prepare', no: '01', label: '适用场景与准备' },
  { id: 'steps', no: '02', label: '操作步骤' },
  { id: 'example', no: '03', label: '实际应用' },
  { id: 'notes', no: '04', label: '注意事项' },
  { id: 'faq', no: '05', label: '常见问题' },
  { id: 'sources', no: '06', label: '资料来源' },
]

watchEffect(() => {
  if (skill.value) {
    applySeo({
      title: `${skill.value.title} — Dots Skills`,
      description: skill.value.tagline,
      path: `/skills/${skill.value.slug}`,
    })
  } else {
    applySeo({ title: 'Skill Not Found', path: `/skills/${props.slug}` })
  }
})
</script>

<template>
  <article v-if="skill" class="skill-detail shell">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <RouterLink to="/">首页</RouterLink>
      <span>/</span>
      <RouterLink to="/skills">技能目录</RouterLink>
      <span>/</span>
      <RouterLink :to="{ path: '/skills', query: { category: skill.category } }">
        {{ skillCategoryLabel(skill.category) }}
      </RouterLink>
      <span>/</span>
      <span>{{ skill.title }}</span>
    </nav>

    <header class="skill-detail__head">
      <div class="skill-detail__labels">
        <span class="badge badge-type">{{ skill.type }}</span>
        <span class="badge">{{ skillCategoryLabel(skill.category) }}</span>
        <span class="badge badge-demo">示例内容</span>
      </div>
      <h1>{{ skill.title }}<span class="hero__period">.</span></h1>
      <p class="skill-detail__tagline">{{ skill.tagline }}</p>
    </header>

    <div class="skill-detail__layout">
      <div class="skill-detail__content">
        <section id="overview" class="content-section">
          <p class="section-marker">00 / 概述</p>
          <h2>这条技能解决什么</h2>
          <p class="body-text">{{ skill.overview }}</p>
        </section>

        <section id="prepare" class="content-section">
          <p class="section-marker">01 / 准备</p>
          <h2>适用场景与前置条件</h2>
          <div class="meta-grid">
            <div class="meta-item">
              <span class="meta-label">适用场景</span>
              <div class="meta-values"><span v-for="item in skill.scenarios" :key="item">{{ item }}</span></div>
            </div>
            <div class="meta-item">
              <span class="meta-label">所需工具或材料</span>
              <div class="meta-values"><span v-for="item in skill.tools" :key="item">{{ item }}</span></div>
            </div>
            <div class="meta-item">
              <span class="meta-label">难度 / 内容类型</span>
              <div class="meta-values"><span>{{ skill.difficulty }}</span><span>{{ skill.type }}</span></div>
            </div>
            <div class="meta-item">
              <span class="meta-label">前置条件</span>
              <div class="meta-values"><span v-for="item in skill.prerequisites" :key="item">{{ item }}</span></div>
            </div>
          </div>
        </section>

        <section id="steps" class="content-section">
          <p class="section-marker">02 / 步骤</p>
          <h2>操作步骤</h2>
          <ol class="steps">
            <li v-for="(step, index) in skill.steps" :key="step.title" class="step">
              <span class="step-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <div class="step-body">
                <h3>{{ step.title }}</h3>
                <p class="step-text">{{ step.text }}</p>
                <CodeBlock v-if="step.code" :code="step.code" label="代码 / 命令 / 提示词" />
                <p v-if="step.tip" class="step-tip"><strong>提示</strong> {{ step.tip }}</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="example" class="content-section">
          <p class="section-marker">03 / 示例</p>
          <h2>实际应用</h2>
          <div class="callout">
            <span class="callout-label">EXAMPLE</span>
            <p>{{ skill.example }}</p>
          </div>
        </section>

        <section id="notes" class="content-section">
          <p class="section-marker">04 / 注意</p>
          <h2>常见问题与注意事项</h2>
          <ul class="notes-list">
            <li v-for="note in skill.notes" :key="note"><span class="note-symbol">!</span>{{ note }}</li>
          </ul>
        </section>

        <section id="faq" class="content-section">
          <p class="section-marker">05 / 问答</p>
          <h2>常见问题</h2>
          <div class="faq-list">
            <details v-for="item in skill.faq" :key="item.q" class="faq-item">
              <summary>{{ item.q }}</summary>
              <p class="body-text">{{ item.a }}</p>
            </details>
          </div>
        </section>

        <section id="sources" class="content-section">
          <p class="section-marker">06 / 来源</p>
          <h2>资料来源</h2>
          <ul class="source-list">
            <li v-for="source in skill.sources" :key="source.url">
              <a :href="source.url" target="_blank" rel="noopener noreferrer">
                {{ source.label }} <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </section>
      </div>

      <aside class="skill-detail__side" aria-label="页面目录">
        <div class="toc">
          <p class="toc__title">ON THIS PAGE</p>
          <a v-for="item in toc" :key="item.id" :href="`#${item.id}`">
            <span>{{ item.no }}</span>{{ item.label }}
          </a>
        </div>
        <div class="side-note">
          <p>找到你想要的答案了吗？</p>
          <RouterLink to="/submit-skill">分享一项你会的技能 →</RouterLink>
        </div>
      </aside>
    </div>

    <section v-if="related.length" class="skill-detail__related">
      <div class="section__head">
        <div>
          <p class="eyebrow">Keep going</p>
          <h2 class="section__title">相关技能</h2>
        </div>
        <RouterLink to="/skills" class="text-link">继续探索 <span aria-hidden="true">↗</span></RouterLink>
      </div>
      <SkillGrid :items="related" />
    </section>
  </article>

  <section v-else class="not-found shell">
    <p class="eyebrow">404 / Unknown skill</p>
    <h1>这条技能不在目录里。</h1>
    <p>换个地址，或回到技能目录继续查找。</p>
    <RouterLink to="/skills" class="button button--primary">浏览技能目录</RouterLink>
  </section>
</template>
