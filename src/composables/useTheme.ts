import { ref } from 'vue'

export type ThemeChoice = 'system' | 'light' | 'dark'
type ResolvedTheme = 'light' | 'dark'

const ORDER: ThemeChoice[] = ['system', 'light', 'dark']
const STORAGE_KEY = 'dots.theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')

function readChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    // localStorage may be disabled
  }
  return 'system'
}

const choice = ref<ThemeChoice>(readChoice())
const resolved = ref<ResolvedTheme>('light')

function apply() {
  resolved.value = choice.value === 'system' ? (media.matches ? 'dark' : 'light') : choice.value
  document.documentElement.dataset.theme = resolved.value
  document.documentElement.dataset.themeChoice = choice.value
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', resolved.value === 'dark' ? '#0b0c0d' : '#f7f7f5')
  try {
    localStorage.setItem(STORAGE_KEY, choice.value)
  } catch {
    // ignore storage failures
  }
}

apply()
media.addEventListener('change', () => {
  if (choice.value === 'system') apply()
})

export function useTheme() {
  const cycle = () => {
    choice.value = ORDER[(ORDER.indexOf(choice.value) + 1) % ORDER.length]
    apply()
  }
  const label = () => `Theme: ${choice.value}. Click to change.`

  return { choice, resolved, cycle, label }
}
