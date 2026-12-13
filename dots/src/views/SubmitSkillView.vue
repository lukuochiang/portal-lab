<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import CodeBlock from '@/components/CodeBlock.vue'
import { skillCategories } from '@/data/skills'

interface DraftStep {
  title: string
  text: string
  code: string
}

const form = reactive({
  title: '',
  tagline: '',
  category: 'ai',
  type: '技能',
  difficulty: '入门',
  scenarios: '',
  tools: '',
  overview: '',
  prerequisites: '',
  example: '',
  notes: '',
  sources: '',
})
const steps = ref<DraftStep[]>([{ title: '', text: '', code: '' }])
const generated = ref('')
const types = ['技能', '教程', '工作流', '提示词', '工具指南']

const slug = computed(() => {
  const ascii = form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return ascii || `skill-${Date.now()}`
})

const lines = (value: string) => value.split('\n').map((line) => line.trim()).filter(Boolean)
const commaList = (value: string) =>
  value.split(/[,，]/).map((item) => item.trim()).filter(Boolean)

function addStep() {
  steps.value.push({ title: '', text: '', code: '' })
}

function removeStep(index: number) {
  steps.value.splice(index, 1)
}

function generate() {
  const payload = {
    slug: slug.value,
    title: form.title,
    tagline: form.tagline,
    category: form.category,
    type: form.type,
    difficulty: form.difficulty,
    scenarios: commaList(form.scenarios),
    tools: commaList(form.tools),
    prerequisites: lines(form.prerequisites),
    overview: form.overview,
    steps: steps.value
      .filter((step) => step.title || step.text || step.code)
      .map((step) => ({ title: step.title, text: step.text, ...(step.code ? { code: step.code } : {}) })),
    example: form.example,
    notes: lines(form.notes),
    sources: lines(form.sources).map((line) => {
      const [label, url] = line.split('|').map((part) => part.trim())
      return { label, url }
    }),
  }
  generated.value = JSON.stringify(payload, null, 2)
}

function download() {
  if (!generated.value) generate()
  const blob = new Blob([generated.value], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${slug.value}.json`
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div class="submit-skill shell">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <RouterLink to="/">首页</RouterLink>
      <span>/</span>
      <RouterLink to="/skills">技能目录</RouterLink>
      <span>/</span>
      <span>提交技能</span>
    </nav>

    <header class="page-hero">
      <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> Submit / 提交技能</p>
      <h1>把你用过的方法，<br />写成别人能照做的步骤<span class="hero__period">.</span></h1>
      <p class="page-hero__lead">
        表单只在浏览器内整理内容并生成 JSON，不会上传到服务器。生成后可复制或下载，再按项目 README 把条目加入
        <code>src/data/skills.ts</code>。
      </p>
    </header>

    <form class="skill-form" @submit.prevent="generate">
      <fieldset class="form-section">
        <legend><span>01</span> 基本信息</legend>
        <div class="form-grid">
          <label class="form-field form-field--wide">
            <span>技能名称 <em>必填</em></span>
            <input v-model="form.title" type="text" placeholder="例如：用正则批量重命名文件" required />
          </label>
          <label class="form-field form-field--wide">
            <span>一句话说明：学会后能完成什么 <em>必填</em></span>
            <input v-model="form.tagline" type="text" placeholder="把散乱的信息整理成可执行的清单" required />
          </label>
          <label class="form-field">
            <span>分类</span>
            <select v-model="form.category">
              <option v-for="category in skillCategories" :key="category.id" :value="category.id">
                {{ category.label }}
              </option>
            </select>
          </label>
          <label class="form-field">
            <span>内容类型</span>
            <select v-model="form.type">
              <option v-for="item in types" :key="item" :value="item">{{ item }}</option>
            </select>
          </label>
          <label class="form-field">
            <span>难度</span>
            <select v-model="form.difficulty">
              <option value="入门">入门</option>
              <option value="进阶">进阶</option>
              <option value="深入">深入</option>
            </select>
          </label>
          <label class="form-field">
            <span>适用场景（用逗号分隔）</span>
            <input v-model="form.scenarios" type="text" placeholder="会议复盘, 项目跟进" />
          </label>
          <label class="form-field">
            <span>适用工具（用逗号分隔）</span>
            <input v-model="form.tools" type="text" placeholder="ChatGPT, Claude" />
          </label>
          <label class="form-field form-field--wide">
            <span>概述 <em>必填</em></span>
            <textarea v-model="form.overview" rows="4" placeholder="这条技能解决什么问题，为什么这样做" required></textarea>
          </label>
          <label class="form-field form-field--wide">
            <span>前置条件（每行一项）</span>
            <textarea v-model="form.prerequisites" rows="3" placeholder="能获取可复制的文章文本"></textarea>
          </label>
        </div>
      </fieldset>

      <fieldset class="form-section">
        <legend><span>02</span> 操作步骤</legend>
        <div v-for="(step, index) in steps" :key="index" class="draft-step">
          <div class="draft-step__head">
            <strong>步骤 {{ String(index + 1).padStart(2, '0') }}</strong>
            <button v-if="steps.length > 1" type="button" @click="removeStep(index)">移除</button>
          </div>
          <label class="form-field">
            <span>步骤标题</span>
            <input v-model="step.title" type="text" placeholder="准备文本并分段" />
          </label>
          <label class="form-field">
            <span>怎么做</span>
            <textarea v-model="step.text" rows="3" placeholder="具体动作与判断依据"></textarea>
          </label>
          <label class="form-field">
            <span>代码 / 命令 / 提示词（可选，将显示为可复制代码块）</span>
            <textarea v-model="step.code" rows="4" placeholder="可选"></textarea>
          </label>
        </div>
        <button type="button" class="button button--ghost" @click="addStep">+ 添加步骤</button>
      </fieldset>

      <fieldset class="form-section">
        <legend><span>03</span> 补充信息</legend>
        <div class="form-grid">
          <label class="form-field form-field--wide">
            <span>实际应用示例</span>
            <textarea v-model="form.example" rows="3"></textarea>
          </label>
          <label class="form-field form-field--wide">
            <span>注意事项（每行一项）</span>
            <textarea v-model="form.notes" rows="3"></textarea>
          </label>
          <label class="form-field form-field--wide">
            <span>资料来源（每行一项，格式：来源名称 | URL）</span>
            <textarea v-model="form.sources" rows="3" placeholder="Mozilla — Readability | https://github.com/mozilla/readability"></textarea>
          </label>
        </div>
      </fieldset>

      <div class="form-actions">
        <button type="submit" class="button button--primary">生成技能 JSON <span aria-hidden="true">→</span></button>
        <button type="button" class="button button--ghost" @click="download">下载 JSON</button>
      </div>
    </form>

    <section v-if="generated" class="generated-result">
      <div class="section__head">
        <div>
          <p class="eyebrow">Result</p>
          <h2 class="section__title">生成的 JSON</h2>
        </div>
        <p class="section__aside">内容仅保存在当前浏览器，不会上传。</p>
      </div>
      <CodeBlock :code="generated" label="skill.json" />
    </section>
  </div>
</template>
