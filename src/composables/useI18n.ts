import { computed } from 'vue'

import { useLocale } from '@/composables/useLocale'
import { messages } from '@/i18n/messages'

export function useI18n() {
  const { locale, setLocale, toggleLocale } = useLocale()
  const t = computed(() => messages[locale.value])

  return { locale, t, setLocale, toggleLocale }
}
