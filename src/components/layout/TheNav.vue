<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

import { useI18n } from '@/composables/useI18n'
import type { NavLink } from '@/data/site'

withDefaults(
  defineProps<{
    links: NavLink[]
    orientation?: 'horizontal' | 'vertical'
  }>(),
  { orientation: 'horizontal' },
)

const emit = defineEmits<{ select: [] }>()

const route = useRoute()
const { t } = useI18n()

function isActive(to: string) {
  const hashIndex = to.indexOf('#')
  if (hashIndex >= 0) return route.hash === to.slice(hashIndex)
  return route.path === to
}
</script>

<template>
  <nav :aria-label="t.nav.ariaLabel">
    <ul :class="orientation === 'horizontal' ? 'flex items-center gap-1' : 'flex flex-col gap-1'">
      <li v-for="link in links" :key="link.to">
        <RouterLink
          :to="link.to"
          :aria-current="isActive(link.to) ? 'page' : undefined"
          class="flex min-h-11 items-center font-medium motion-safe:transition-colors motion-safe:duration-200"
          :class="[
            orientation === 'horizontal'
              ? 'rounded-full px-3 py-2 text-sm'
              : 'w-full rounded-xl px-4 py-2.5 text-base',
            isActive(link.to)
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          ]"
          @click="emit('select')"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
