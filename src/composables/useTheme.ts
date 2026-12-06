import { onMounted, onUnmounted, ref } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

const theme = ref<Theme>('light')
let initialized = false
let mediaQuery: MediaQueryList | null = null

function applyTheme(value: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = value
}

function persistTheme(value: Theme) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, value)
}

function resolveInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored

  if (typeof window.matchMedia !== 'function') return 'light'

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function handleSystemChange(event: MediaQueryListEvent) {
  if (typeof window === 'undefined') return
  if (window.localStorage.getItem(STORAGE_KEY)) return
  theme.value = event.matches ? 'dark' : 'light'
  applyTheme(theme.value)
}

export function useTheme() {
  function setTheme(value: Theme) {
    theme.value = value
    applyTheme(value)
    persistTheme(value)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  onMounted(() => {
    if (initialized) return
    initialized = true

    theme.value = resolveInitialTheme()
    applyTheme(theme.value)

    if (typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      mediaQuery.addEventListener('change', handleSystemChange)
    }
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', handleSystemChange)
    mediaQuery = null
  })

  return { theme, toggleTheme, setTheme }
}
