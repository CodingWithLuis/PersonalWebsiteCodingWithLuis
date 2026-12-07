import { nextTick, watch } from 'vue'
import {
  START_LOCATION,
  createRouter,
  createWebHistory,
  type RouteLocationNormalizedLoaded,
  type RouteRecordRaw,
} from 'vue-router'

import { locale } from '@/composables/useLocale'
import { profile } from '@/data/site'
import { messages } from '@/i18n/messages'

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
  },
  ...legacySections.map<RouteRecordRaw>((section) => ({
    path: `/${section}`,
    redirect: { path: '/', hash: `#${section}` },
  })),
  {
    path: '/proyectos/criptomonedas',
    name: 'project-crypto',
    component: () => import('@/views/CryptoProjectView.vue'),
  },
  {
    path: '/proyectos/certificados',
    name: 'project-certificates',
    component: () => import('@/views/CertificatesProjectView.vue'),
  },
  {
    path: '/proyectos/directorio-proveedores',
    name: 'project-health-directory',
    component: () => import('@/views/HealthDirectoryProjectView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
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

function applyRouteMeta(to: RouteLocationNormalizedLoaded) {
  const t = messages[locale.value]
  const isNotFound = to.name === 'not-found'
  const isCryptoProject = to.name === 'project-crypto'
  const isCertificatesProject = to.name === 'project-certificates'
  const isHealthDirectoryProject = to.name === 'project-health-directory'

  const pageTitle = isNotFound
    ? `${t.seo.notFoundTitle} · ${profile.name}`
    : isCryptoProject
      ? `${profile.name} · ${t.seo.cryptoTitle}`
      : isCertificatesProject
        ? `${profile.name} · ${t.seo.certificatesTitle}`
        : isHealthDirectoryProject
          ? `${profile.name} · ${t.seo.healthDirectoryTitle}`
          : `${profile.name} · ${t.seo.homeTitle}`
  const pageDescription = isNotFound
    ? t.seo.notFoundDescription
    : isCryptoProject
      ? t.seo.cryptoDescription
      : isCertificatesProject
        ? t.seo.certificatesDescription
        : isHealthDirectoryProject
          ? t.seo.healthDirectoryDescription
          : t.seo.homeDescription
  const robots = isNotFound ? 'noindex, nofollow' : 'index, follow'
  const pageUrl = canonicalUrl(to.path)

  document.title = pageTitle
  setMeta('meta[name="description"]', pageDescription)
  setMeta('meta[name="robots"]', robots)
  setMeta('meta[property="og:title"]', pageTitle)
  setMeta('meta[property="og:description"]', pageDescription)
  setMeta('meta[property="og:url"]', pageUrl)
  setMeta('meta[property="og:locale"]', locale.value === 'es' ? 'es_MX' : 'en_US')
  setMeta('meta[name="twitter:title"]', pageTitle)
  setMeta('meta[name="twitter:description"]', pageDescription)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl)
}

watch(locale, () => applyRouteMeta(router.currentRoute.value))

router.afterEach(async (to, from) => {
  applyRouteMeta(to)

  if (from === START_LOCATION) return
  if (to.path === from.path) return

  await nextTick()
  document.getElementById('contenido')?.focus()
})

export default router
