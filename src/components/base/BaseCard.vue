<script setup lang="ts">
withDefaults(defineProps<{ as?: 'div' | 'article' | 'li' }>(), { as: 'div' })
</script>

<template>
  <component
    :is="as"
    class="rounded-card border border-border bg-card p-6 shadow-sm motion-safe:transition motion-safe:duration-200"
  >
    <slot />
  </component>
</template>
