<script setup lang="ts">
import { Github, ExternalLink, Sparkles, FolderGit2 } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import { projects } from '@/data/projects'
import { socials } from '@/data/site'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const github = socials.find((social) => social.icon === 'github')
const isExternalGithub = github?.url.startsWith('http') ?? false
const githubHref = isExternalGithub ? github?.url : undefined
const githubTo = isExternalGithub ? undefined : (github?.url ?? '/contacto')
</script>

<template>
  <BaseSection id="proyectos" eyebrow="Proyectos" title="Proyectos en lo que he trabajado" description="Una selección de proyectos donde participé que abarcan desde mejoras al código
    existente, creación y diseño de sistemas a medida desde cero para clientes así como algunos
    proyectos realizados con estudiantes para su aprendizaje" :heading-level="headingLevel">
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <BaseCard v-for="project in projects" :key="project.title" as="article"
        class="group relative flex h-full flex-col overflow-hidden hover:border-primary/50 hover:shadow-md"
        :class="project.featured ? 'md:col-span-2' : ''">
        <div v-if="project.featured" aria-hidden="true"
          class="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 blur-2xl" />

        <div class="relative flex items-start justify-between gap-4">
          <div>
            <p v-if="project.featured"
              class="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              <Sparkles :size="14" aria-hidden="true" />
              Proyecto destacado
            </p>
            <p class="text-xs font-medium text-muted-foreground">{{ project.year }}</p>
            <h3 class="mt-1 text-xl font-bold text-foreground sm:text-2xl">{{ project.title }}</h3>
          </div>
          <span
            class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary motion-safe:transition-colors motion-safe:duration-200 group-hover:bg-primary group-hover:text-primary-foreground"
            aria-hidden="true">
            <FolderGit2 :size="20" />
          </span>
        </div>

        <p class="relative mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {{ project.description }}
        </p>

        <div class="relative mt-4 flex flex-wrap gap-2">
          <BaseBadge v-for="tag in project.tags" :key="tag" tone="muted">
            {{ tag }}
          </BaseBadge>
        </div>

        <div class="relative mt-auto flex flex-wrap gap-3 pt-6">
          <BaseButton v-if="project.demoUrl" :href="project.demoUrl" variant="primary" size="sm">
            Ver demo
            <ExternalLink :size="16" aria-hidden="true" />
          </BaseButton>
          <BaseButton v-if="project.repoUrl" :href="project.repoUrl" variant="outline" size="sm">
            Código
            <Github :size="16" aria-hidden="true" />
          </BaseButton>
        </div>
      </BaseCard>
    </div>

  </BaseSection>
</template>
