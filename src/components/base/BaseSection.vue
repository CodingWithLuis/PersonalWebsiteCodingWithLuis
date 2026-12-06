<script setup lang="ts">
withDefaults(
  defineProps<{
    id: string
    eyebrow?: string
    title: string
    description?: string
    align?: 'left' | 'center'
    headingLevel?: 1 | 2
  }>(),
  { align: 'left', headingLevel: 2 },
)
</script>

<template>
  <section
    :id="id"
    :aria-labelledby="`${id}-title`"
    class="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    :class="headingLevel === 2 ? 'border-t border-border/70' : ''"
  >
    <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
        <p
          v-if="eyebrow"
          class="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary"
        >
          <span aria-hidden="true" class="size-1.5 rounded-full bg-accent" />
          {{ eyebrow }}
        </p>
        <component
          :is="headingLevel === 1 ? 'h1' : 'h2'"
          :id="`${id}-title`"
          class="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          {{ title }}
        </component>
        <p v-if="description" class="mt-4 text-base leading-relaxed text-muted-foreground">
          {{ description }}
        </p>
      </div>
      <div class="mt-10 sm:mt-12">
        <slot />
      </div>
    </div>
  </section>
</template>
