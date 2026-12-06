import { ref } from 'vue'

import type { Locale } from '@/i18n/types'

const STORAGE_KEY = 'locale'
const DEFAULT_LOCALE: Locale = 'es'

function isLocale(value: string | null | undefined): value is Locale {
  return value === 'es' || value === 'en'
}

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  const stored = window.localStorage.getItem(STORAGE_KEY)
  return isLocale(stored) ? stored : DEFAULT_LOCALE
}

export const locale = ref<Locale>(resolveInitialLocale())

function applyLocale(value: Locale) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = value
}

applyLocale(locale.value)

export function useLocale() {
  function setLocale(value: Locale) {
    locale.value = value
    applyLocale(value)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, value)
    }
  }

  function toggleLocale() {
    setLocale(locale.value === 'es' ? 'en' : 'es')
  }

  return { locale, setLocale, toggleLocale }
}
