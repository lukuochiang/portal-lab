export interface AIProduct {
  id: string
  name: string
  slug: string
  description: string
  category: string[]
  website: string
  logo?: string
  mark: string
  accent: string
  featured?: boolean
  addedAt?: string
  features?: string[]
  platforms?: string[]
}

export interface Category {
  id: string
  label: string
  description: string
}

export type SkillDifficulty = '入门' | '进阶' | '深入'

export interface SkillStep {
  title: string
  text: string
  code?: string
  tip?: string
}

export interface SkillFaq {
  q: string
  a: string
}

export interface SkillSource {
  label: string
  url: string
}

export interface Skill {
  id: string
  slug: string
  title: string
  tagline: string
  type: string
  category: string
  difficulty: SkillDifficulty
  scenarios: string[]
  tools: string[]
  prerequisites: string[]
  overview: string
  featured?: boolean
  steps: SkillStep[]
  example: string
  notes: string[]
  faq: SkillFaq[]
  sources: SkillSource[]
}

export interface SkillCategory {
  id: string
  label: string
  en: string
  description: string
}

export interface SkillCollection {
  slug: string
  title: string
  en: string
  description: string
  skills: string[]
}
