import { onMounted, ref } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

const theme = ref<Theme>('dark')
let initialized = false

function applyTheme(value: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = value
}

function persistTheme(value: Theme) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, value)
}

function resolveInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored

  return 'dark'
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
  })

  return { theme, toggleTheme, setTheme }
}
