import type { Category } from '@/types'

export const categories: Category[] = [
  {
    id: 'ai-assistants',
    label: 'AI Assistants',
    description: 'Conversational helpers for everyday work',
  },
  {
    id: 'ai-agents',
    label: 'AI Agents',
    description: 'Autonomous systems that carry out tasks',
  },
  {
    id: 'ai-search',
    label: 'AI Search',
    description: 'Answer engines with sources and context',
  },
  {
    id: 'ai-writing',
    label: 'AI Writing',
    description: 'Tools for drafting, editing and ideas',
  },
  {
    id: 'ai-coding',
    label: 'AI Coding',
    description: 'Assistants and editors for building software',
  },
  {
    id: 'ai-image',
    label: 'AI Image Generation',
    description: 'Turn prompts into still images',
  },
  {
    id: 'ai-video',
    label: 'AI Video',
    description: 'Generate and edit moving images',
  },
  {
    id: 'ai-productivity',
    label: 'AI Productivity',
    description: 'Less busywork across your workflow',
  },
]

export const categoryLabel = (id: string): string =>
  categories.find((category) => category.id === id)?.label ?? id
