import { nextTick } from 'vue'
import { START_LOCATION, createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import { profile } from '@/data/site'

const defaultTitle = `${profile.name} · Portafolio y cursos`
const defaultDescription =
  'Portafolio de Luis: desarrollador frontend, creador de contenido y cursos de programación en YouTube.'
const siteUrl = profile.url.replace(/\/$/, '')

const legacySections = [
  'sobre-mi',
  'docencia',
  'habilidades',
  'proyectos',
  'youtube',
  'cursos',
  'contacto',
]

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      description: defaultDescription,
    },
  },
  ...legacySections.map<RouteRecordRaw>((section) => ({
    path: `/${section}`,
    redirect: { path: '/', hash: `#${section}` },
  })),
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: {
      title: 'Página no encontrada',
      description: 'La página que buscas no existe o cambió de lugar.',
      robots: 'noindex, nofollow',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition

    const reducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reducedMotion ? 'auto' : 'smooth'

    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ el: to.hash, behavior }), 0)
      })
    }

    return { top: 0, behavior }
  },
})

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content)
}

function canonicalUrl(path: string) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`
}

router.afterEach(async (to, from) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : undefined
  const description = typeof to.meta.description === 'string' ? to.meta.description : undefined
  const robots = typeof to.meta.robots === 'string' ? to.meta.robots : 'index, follow'

  const pageTitle = title ? `${title} · ${profile.name}` : defaultTitle
  const pageDescription = description ?? defaultDescription
  const pageUrl = canonicalUrl(to.path)

  document.title = pageTitle
  setMeta('meta[name="description"]', pageDescription)
  setMeta('meta[name="robots"]', robots)
  setMeta('meta[property="og:title"]', pageTitle)
  setMeta('meta[property="og:description"]', pageDescription)
  setMeta('meta[property="og:url"]', pageUrl)
  setMeta('meta[name="twitter:title"]', pageTitle)
  setMeta('meta[name="twitter:description"]', pageDescription)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl)

  if (from === START_LOCATION) return
  if (to.path === from.path) return

  await nextTick()
  document.getElementById('contenido')?.focus()
})

export default router
