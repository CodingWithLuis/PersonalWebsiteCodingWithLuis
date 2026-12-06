import { onMounted, onUnmounted, ref } from 'vue'

export function useReducedMotion() {
  const prefersReducedMotion = ref(false)
  let mediaQuery: MediaQueryList | null = null

  function update(event: MediaQueryList | MediaQueryListEvent) {
    prefersReducedMotion.value = event.matches
  }

  onMounted(() => {
    if (typeof window.matchMedia !== 'function') return

    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    update(mediaQuery)
    mediaQuery.addEventListener('change', update)
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', update)
    mediaQuery = null
  })

  return { prefersReducedMotion }
}
