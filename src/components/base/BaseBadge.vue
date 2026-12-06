<script setup lang="ts">
type BadgeTone = 'primary' | 'secondary' | 'accent' | 'muted'

const tones: Record<BadgeTone, string> = {
  primary: 'bg-primary/10 text-primary ring-primary/20',
  secondary: 'bg-secondary/10 text-secondary ring-secondary/20',
  accent: 'bg-accent/15 text-warning ring-accent/30',
  muted: 'bg-muted text-muted-foreground ring-border',
}

withDefaults(defineProps<{ tone?: BadgeTone }>(), { tone: 'muted' })
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset"
    :class="tones[tone]"
  >
    <slot />
  </span>
</template>
