<script setup lang="ts">
import { Clock, BookOpen, ArrowUpRight, Heart, GraduationCap } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import { courses } from '@/data/courses'
import type { CourseLevel } from '@/types/course'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

type Tone = 'primary' | 'secondary' | 'accent' | 'muted'

const levelTone: Record<CourseLevel, Tone> = {
  Principiante: 'primary',
  Intermedio: 'secondary',
  Avanzado: 'accent',
}
</script>

<template>
  <BaseSection id="cursos" eyebrow="Cursos" title="Cursos de YouTube y Gumroad"
    description="Series completas y en español. Cada curso está pensado para que avances a tu ritmo, desde los fundamentos hasta temas avanzados."
    :heading-level="headingLevel">
    <ul class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <BaseCard v-for="(course, index) in courses" :key="course.title" as="li"
        class="group relative flex h-full flex-col overflow-hidden hover:border-primary/50 hover:shadow-md">
        <div aria-hidden="true"
          class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

        <div class="flex items-start justify-between gap-3">
          <span class="font-mono text-sm font-bold text-muted-foreground" aria-hidden="true">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <BaseBadge :tone="levelTone[course.level]">{{ course.level }}</BaseBadge>
        </div>

        <h3 class="mt-3 flex items-start gap-2 text-lg font-bold leading-snug text-foreground">
          <GraduationCap :size="20" aria-hidden="true" class="mt-0.5 shrink-0 text-primary" />
          {{ course.title }}
        </h3>

        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
          {{ course.description }}
        </p>

        <div class="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground">
          <span class="inline-flex items-center gap-1.5">
            <Clock :size="14" aria-hidden="true" />
            {{ course.duration }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <BookOpen :size="14" aria-hidden="true" />
            {{ course.lessons }} lecciones
          </span>
          <span>{{ course.publishedAt }}</span>
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          <BaseBadge v-for="tag in course.tags" :key="tag" tone="muted">{{ tag }}</BaseBadge>
        </div>

        <div class="mt-auto pt-5">
          <BaseButton :href="course.url" variant="outline" size="sm" class="w-full">
            Ver curso
            <ArrowUpRight :size="16" aria-hidden="true" />
          </BaseButton>
        </div>
      </BaseCard>
    </ul>
  </BaseSection>
</template>
