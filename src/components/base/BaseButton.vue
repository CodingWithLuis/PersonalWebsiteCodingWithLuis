<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent'
type ButtonSize = 'sm' | 'md'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover',
  secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:opacity-90',
  outline: 'border border-border bg-card text-foreground hover:bg-muted',
  ghost: 'text-foreground hover:bg-muted',
  accent: 'bg-accent text-accent-foreground shadow-sm hover:opacity-90',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm',
  md: 'min-h-12 px-5 text-base',
}

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    href?: string
    to?: string
    external?: boolean
  }>(),
  { variant: 'primary', size: 'md', external: false },
)

const isExternal = computed(() => props.external || (props.href?.startsWith('http') ?? false))

const classes = computed(() => [
  'inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold motion-safe:transition-colors motion-safe:duration-200 disabled:cursor-not-allowed disabled:opacity-60',
  variants[props.variant],
  sizes[props.size],
])
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classes">
    <slot />
  </RouterLink>
  <a
    v-else-if="href"
    :href="href"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </a>
  <button v-else type="button" :class="classes">
    <slot />
  </button>
</template>
