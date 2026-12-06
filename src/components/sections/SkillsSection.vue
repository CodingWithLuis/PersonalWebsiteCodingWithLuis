<script setup lang="ts">
import { computed, ref } from 'vue'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import SkillIcon from '@/components/skills/SkillIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { skills } from '@/data/skills'
import type { SkillCategory } from '@/types/skill'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const { t, locale } = useI18n()

type Filter = SkillCategory | 'all'
type Tone = 'primary' | 'secondary' | 'accent' | 'muted'

const categories = computed<Array<{ id: Filter; label: string }>>(() => [
  { id: 'all', label: t.value.skills.categories.all },
  { id: 'frontend', label: t.value.skills.categories.frontend },
  { id: 'backend', label: t.value.skills.categories.backend },
  { id: 'tools', label: t.value.skills.categories.tools },
  { id: 'soft', label: t.value.skills.categories.soft },
  { id: 'database', label: t.value.skills.categories.database },
])

const categoryMeta: Record<
  SkillCategory,
  {
    tone: Tone
    iconWrap: string
    glow: string
    card: string
    watermark: string
  }
> = {
  frontend: {
    tone: 'primary',
    iconWrap: 'bg-primary/10 text-primary ring-primary/20',
    glow: 'bg-primary/25',
    card: 'hover:border-primary/50',
    watermark: 'text-primary',
  },
  backend: {
    tone: 'secondary',
    iconWrap: 'bg-secondary/10 text-secondary ring-secondary/20',
    glow: 'bg-secondary/25',
    card: 'hover:border-secondary/50',
    watermark: 'text-secondary',
  },
  tools: {
    tone: 'accent',
    iconWrap: 'bg-accent/15 text-primary ring-accent/30',
    glow: 'bg-accent/30',
    card: 'hover:border-accent/60',
    watermark: 'text-primary',
  },
  soft: {
    tone: 'muted',
    iconWrap: 'bg-muted text-muted-foreground ring-border',
    glow: 'bg-muted-foreground/20',
    card: 'hover:border-muted-foreground/40',
    watermark: 'text-muted-foreground',
  },
  database: {
    tone: 'muted',
    iconWrap: 'bg-muted text-muted-foreground ring-border',
    glow: 'bg-muted-foreground/20',
    card: 'hover:border-muted-foreground/40',
    watermark: 'text-muted-foreground',
  },
}

const allSkills = computed(() => skills[locale.value])
const activeCategory = ref<Filter>('all')

const filteredSkills = computed(() =>
  activeCategory.value === 'all'
    ? allSkills.value
    : allSkills.value.filter((skill) => skill.category === activeCategory.value),
)

const counts = computed<Record<Filter, number>>(() => {
  const result: Record<Filter, number> = {
    all: allSkills.value.length,
    frontend: 0,
    backend: 0,
    tools: 0,
    soft: 0,
    database: 0,
  }

  for (const skill of allSkills.value) {
    result[skill.category] += 1
  }

  return result
})
</script>

<template>
  <BaseSection
    id="habilidades"
    :eyebrow="t.skills.eyebrow"
    :title="t.skills.title"
    :description="t.skills.description"
    :heading-level="headingLevel"
  >
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2" role="group" :aria-label="t.skills.filterLabel">
          <button
            v-for="category in categories"
            :key="category.id"
            type="button"
            :aria-pressed="activeCategory === category.id"
            class="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold motion-safe:transition-colors motion-safe:duration-200"
            :class="
              activeCategory === category.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
            "
            @click="activeCategory = category.id"
          >
            {{ category.label }}
            <span
              class="rounded-full px-1.5 py-0.5 text-xs font-bold"
              :class="
                activeCategory === category.id
                  ? 'bg-primary-foreground/15 text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              "
            >
              {{ counts[category.id] }}
            </span>
          </button>
        </div>

        <p class="text-sm font-medium text-muted-foreground">
          <span class="font-semibold text-foreground">{{ filteredSkills.length }}</span>
          {{ filteredSkills.length === 1 ? t.skills.countOne : t.skills.countMany }}
        </p>
      </div>

      <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="skill in filteredSkills"
          :key="skill.name"
          class="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm motion-safe:transition motion-safe:duration-200 hover:-translate-y-1 hover:shadow-lg"
          :class="categoryMeta[skill.category].card"
        >
          <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100"
          />
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full opacity-0 blur-2xl motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100"
            :class="categoryMeta[skill.category].glow"
          />
          <span
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-6 -right-4 opacity-10 motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110"
            :class="categoryMeta[skill.category].watermark"
          >
            <SkillIcon :icon="skill.icon" :size="104" />
          </span>

          <div class="relative flex items-start justify-between gap-3">
            <span
              aria-hidden="true"
              class="grid size-14 shrink-0 place-items-center rounded-2xl ring-1 ring-inset motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110"
              :class="categoryMeta[skill.category].iconWrap"
            >
              <SkillIcon :icon="skill.icon" :size="30" />
            </span>
            <BaseBadge :tone="categoryMeta[skill.category].tone">
              {{ t.skills.categories[skill.category] }}
            </BaseBadge>
          </div>

          <h3 class="relative mt-5 text-lg font-bold tracking-tight text-foreground">
            {{ skill.name }}
          </h3>
        </li>
      </ul>
    </div>
  </BaseSection>
</template>
