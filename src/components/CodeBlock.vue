<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ code: string; label?: string }>(), { label: '代码' })
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1600)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="code-block">
    <div class="code-block__head">
      <span>{{ label }}</span>
      <button type="button" @click="copy">{{ copied ? '已复制' : '复制代码' }}</button>
    </div>
    <pre><code>{{ code }}</code></pre>
  </div>
</template>
