<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowUpRight,
  Boxes,
  Check,
  Code2,
  Database,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-vue-next'

import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import { teachingExperience } from '@/data/teaching'
import type { TeachingCourseIcon } from '@/types/teaching'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const courseIcons: Record<TeachingCourseIcon, Component> = {
  oop: Boxes,
  structured: Code2,
  database: Database,
  other: Layers,
}
</script>

<template>
  <BaseSection
    id="docencia"
    eyebrow="Docencia"
    title="Enseñar programación en la universidad"
    description="Compartí el aula universitaria enseñando las bases de la programación y acompañando a estudiantes en sus primeros proyectos técnicos."
    :heading-level="headingLevel"
  >
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div
        class="relative flex flex-col overflow-hidden rounded-card border border-border bg-gradient-to-br from-secondary to-primary p-6 text-primary-foreground sm:p-8"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full bg-accent/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-16 -left-10 size-44 rounded-full bg-primary-foreground/10 blur-2xl"
        />

        <div class="relative flex flex-wrap items-start justify-between gap-4">
          <div class="flex items-center gap-4">
            <span
              aria-hidden="true"
              class="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary-foreground/15 ring-1 ring-inset ring-primary-foreground/25"
            >
              <GraduationCap :size="32" />
            </span>
            <div>
              <p class="text-sm font-medium text-primary-foreground/80">
                {{ teachingExperience.institution }}
              </p>
              <h3 class="text-xl font-bold sm:text-2xl">{{ teachingExperience.role }}</h3>
              <p class="mt-1 flex items-center gap-2 text-sm text-primary-foreground/80">
                <MapPin :size="16" aria-hidden="true" />
                {{ teachingExperience.location }}
              </p>
            </div>
          </div>

          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold text-primary-foreground ring-1 ring-inset ring-primary-foreground/25"
          >
            <GraduationCap :size="14" aria-hidden="true" />
            Docencia universitaria
          </span>
        </div>

        <p
          class="relative mt-5 max-w-2xl text-sm leading-relaxed text-primary-foreground sm:text-base"
        >
          {{ teachingExperience.description }}
        </p>

        <h4
          class="relative mt-6 text-sm font-semibold uppercase tracking-wide text-primary-foreground/80"
        >
          Materias impartidas
        </h4>
        <ul class="relative mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <li
            v-for="course in teachingExperience.courses"
            :key="course.name"
            class="flex items-center gap-3 rounded-xl bg-primary-foreground/10 p-3 ring-1 ring-inset ring-primary-foreground/15"
          >
            <span
              aria-hidden="true"
              class="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-foreground/15"
            >
              <component :is="courseIcons[course.icon]" :size="18" />
            </span>
            <span class="text-sm font-semibold">{{ course.name }}</span>
          </li>
        </ul>
      </div>

      <div class="flex flex-col gap-6">
        <BaseCard class="flex-1">
          <h3 class="flex items-center gap-2 text-lg font-bold text-foreground">
            <Sparkles :size="20" aria-hidden="true" class="text-primary" />
            Lo que aporté en el aula
          </h3>
          <ul class="mt-4 space-y-3">
            <li
              v-for="highlight in teachingExperience.highlights"
              :key="highlight"
              class="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
            >
              <Check :size="16" aria-hidden="true" class="mt-0.5 shrink-0 text-primary" />
              {{ highlight }}
            </li>
          </ul>
        </BaseCard>

        <BaseCard class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 class="text-lg font-bold text-foreground">¿Buscas una charla o taller?</h3>
            <p class="mt-1 text-sm leading-relaxed text-muted-foreground">
              Puedo preparar sesiones prácticas de programación, bases de datos o introducción al
              desarrollo web.
            </p>
          </div>
          <BaseButton to="#contacto" variant="primary" size="sm" class="shrink-0">
            Hablemos
            <ArrowUpRight :size="16" aria-hidden="true" />
          </BaseButton>
        </BaseCard>
      </div>
    </div>
  </BaseSection>
</template>
