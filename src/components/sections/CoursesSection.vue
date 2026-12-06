<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight, GraduationCap } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import { useI18n } from '@/composables/useI18n'
import { courses } from '@/data/courses'
import type { CourseLevel } from '@/types/course'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const { t, locale } = useI18n()
const list = computed(() => courses[locale.value])

type Tone = 'primary' | 'secondary' | 'accent' | 'muted'

const levelTone: Record<CourseLevel, Tone> = {
  beginner: 'primary',
  intermediate: 'secondary',
  advanced: 'accent',
}
</script>

<template>
  <BaseSection
    id="cursos"
    :eyebrow="t.courses.eyebrow"
    :title="t.courses.title"
    :description="t.courses.description"
    :heading-level="headingLevel"
  >
    <ul class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <BaseCard
        v-for="(course, index) in list"
        :key="course.title"
        as="li"
        class="group relative flex h-full flex-col overflow-hidden hover:border-primary/50 hover:shadow-md"
      >
        <div
          aria-hidden="true"
          class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent"
        />

        <div class="flex items-start justify-between gap-3">
          <span class="font-mono text-sm font-bold text-muted-foreground" aria-hidden="true">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <BaseBadge :tone="levelTone[course.level]">{{
            t.courses.levels[course.level]
          }}</BaseBadge>
        </div>

        <h3 class="mt-3 flex items-start gap-2 text-lg font-bold leading-snug text-foreground">
          <GraduationCap :size="20" aria-hidden="true" class="mt-0.5 shrink-0 text-primary" />
          {{ course.title }}
        </h3>

        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
          {{ course.description }}
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <BaseBadge v-for="tag in course.tags" :key="tag" tone="muted">{{ tag }}</BaseBadge>
        </div>

        <div class="mt-auto pt-5">
          <BaseButton :href="course.url" variant="outline" size="sm" class="w-full">
            {{ t.courses.view }}
            <ArrowUpRight :size="16" aria-hidden="true" />
          </BaseButton>
        </div>
      </BaseCard>
    </ul>
  </BaseSection>
</template>
