<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, Moon, Sun, Youtube } from 'lucide-vue-next'

import BaseButton from '@/components/base/BaseButton.vue'
import TheNav from '@/components/layout/TheNav.vue'
import { useTheme } from '@/composables/useTheme'
import { navigation, profile } from '@/data/site'
import { youtubeChannel } from '@/data/youtube'

const { theme, toggleTheme } = useTheme()
const route = useRoute()

const mobileOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)

function closeMenu() {
  mobileOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
    <div
      class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18 lg:px-8"
    >
      <RouterLink
        to="/"
        class="flex min-h-11 items-center gap-2.5 rounded-full font-bold text-foreground"
        @click="closeMenu"
      >
        <span
          class="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-black text-primary-foreground"
          aria-hidden="true"
        >
          {{ profile.initials }}
        </span>
        <span class="text-lg tracking-tight">{{ profile.name }}</span>
      </RouterLink>

      <div class="hidden xl:block">
        <TheNav :links="navigation" />
      </div>

      <div class="flex items-center gap-2">
        <a
          :href="youtubeChannel.url"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted sm:inline-flex"
        >
          <Youtube :size="18" aria-hidden="true" class="text-danger" />
          Suscríbete
        </a>

        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground hover:bg-muted"
          :aria-label="theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro'"
          @click="toggleTheme"
        >
          <Sun v-if="theme === 'dark'" :size="20" aria-hidden="true" />
          <Moon v-else :size="20" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground hover:bg-muted xl:hidden"
          :aria-expanded="mobileOpen"
          :aria-controls="'menu-movil'"
          :aria-label="mobileOpen ? 'Cerrar menú' : 'Abrir menú'"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="20" aria-hidden="true" />
          <Menu v-else :size="20" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      id="menu-movil"
      class="border-t border-border/80 bg-background xl:hidden"
    >
      <div class="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
        <TheNav :links="navigation" orientation="vertical" @select="closeMenu" />
        <BaseButton :href="youtubeChannel.url" variant="primary" size="sm" class="mt-4 w-full">
          <Youtube :size="18" aria-hidden="true" />
          Suscríbete al canal
        </BaseButton>
      </div>
    </div>
  </header>
</template>
