<script setup lang="ts">
import { computed } from 'vue'
import { Github, Youtube, Linkedin, Twitter, Mail } from 'lucide-vue-next'
import type { SocialIcon } from '@/types/youtube'

const icons = {
  github: Github,
  youtube: Youtube,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
} as const

const props = withDefaults(defineProps<{ name: SocialIcon; size?: number }>(), { size: 20 })

const icon = computed(() => icons[props.name])
</script>

<template>
  <component :is="icon" :size="size" aria-hidden="true" />
</template>
