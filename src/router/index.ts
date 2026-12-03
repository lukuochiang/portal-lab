import { createRouter, createWebHistory } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    description?: string
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: {
        title: 'Dots — Discover the AI Universe',
        description:
          'Discover and explore AI assistants, agents, search tools, creative applications, and the latest AI products.',
      },
    },
    {
      path: '/product/:slug',
      name: 'product',
      component: () => import('@/views/ProductView.vue'),
      props: true,
    },
    {
      path: '/skills',
      name: 'skills',
      component: () => import('@/views/SkillsView.vue'),
      meta: {
        title: 'Skills — Dots',
        description: 'Learn a skill. Get things done. Discover practical skills, workflows and guides for everyday work.',
      },
    },
    {
      path: '/skills/:slug',
      name: 'skill-detail',
      component: () => import('@/views/SkillDetailView.vue'),
      props: true,
    },
    {
      path: '/collections',
      name: 'collections',
      component: () => import('@/views/CollectionsView.vue'),
      meta: {
        title: 'Skill Collections — Dots',
        description: 'Goal-based collections of practical skills, AI workflows and step-by-step guides.',
      },
    },
    {
      path: '/collections/:slug',
      name: 'collection-detail',
      component: () => import('@/views/CollectionDetailView.vue'),
      props: true,
    },
    {
      path: '/submit-skill',
      name: 'submit-skill',
      component: () => import('@/views/SubmitSkillView.vue'),
      meta: {
        title: 'Submit a Skill — Dots',
        description: 'Write down a method you actually use as steps others can follow.',
      },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/InfoView.vue'),
      props: { page: 'about' },
      meta: { title: 'About', description: 'Why Dots exists and how products are selected.' },
    },
    {
      path: '/submit',
      name: 'submit',
      component: () => import('@/views/InfoView.vue'),
      props: { page: 'submit' },
      meta: { title: 'Submit a Product', description: 'Suggest an AI product for the Dots directory.' },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/InfoView.vue'),
      props: { page: 'contact' },
      meta: { title: 'Contact', description: 'Get in touch with Dots.' },
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/InfoView.vue'),
      props: { page: 'privacy' },
      meta: { title: 'Privacy', description: 'How Dots handles privacy and local data.' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Page Not Found', description: 'This page could not be found on Dots.' },
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) return { el: to.hash, top: 72, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

export default router
