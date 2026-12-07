<script setup lang="ts">
import { computed } from 'vue'
import {
  Accessibility,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Sparkles,
  Users,
  Webhook,
} from 'lucide-vue-next'
import {
  siGithub,
  siLaravel,
  siSymfony,
  siLivewire,
  siSharp,
  siPhp,
  siNeovim,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siMongodb,
  siMysql,
  siSqlite,
  siTailwindcss,
  siBootstrap,
  siTypescript,
  siVite,
  siVuedotjs,
} from 'simple-icons'

import type { SkillIcon } from '@/types/skill'

const props = withDefaults(defineProps<{ icon: SkillIcon; size?: number }>(), { size: 28 })

type LucideIcon = typeof Accessibility

const brandIcons: Partial<Record<SkillIcon, string>> = {
  laravel: siLaravel.path,
  php: siPhp.path,
  symfony: siSymfony.path,
  livewire: siLivewire.path,
  csharp: siSharp.path,
  neovim: siNeovim.path,
  vue: siVuedotjs.path,
  typescript: siTypescript.path,
  tailwind: siTailwindcss.path,
  bootstrap: siBootstrap.path,
  javascript: siJavascript.path,
  node: siNodedotjs.path,
  postgresql: siPostgresql.path,
  mongodb: siMongodb.path,
  mysql: siMysql.path,
  sqlite: siSqlite.path,
  vite: siVite.path,
  github: siGithub.path,
}

const lucideIcons: Partial<Record<SkillIcon, LucideIcon>> = {
  api: Webhook,
  communication: MessageCircle,
  teaching: GraduationCap,
  teamwork: Users,
  'critical-thinking': Lightbulb,
}

const brand = computed(() => brandIcons[props.icon])
const lucide = computed(() => lucideIcons[props.icon])
</script>

<template>
  <svg v-if="brand" :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"
    focusable="false">
    <path :d="brand" />
  </svg>
  <component v-else :is="lucide ?? Sparkles" :size="size" aria-hidden="true" class="shrink-0" />
</template>
