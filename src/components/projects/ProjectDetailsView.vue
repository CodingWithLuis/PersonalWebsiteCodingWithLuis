<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowLeft, Layers, ShieldCheck } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import type { ProjectDetails } from '@/types/projectDetails'

const props = defineProps<{
  project: ProjectDetails
  moduleIcons: Component[]
}>()

const moduleAccents = [
  'bg-primary/10 text-primary ring-primary/20',
  'bg-secondary/10 text-secondary ring-secondary/20',
  'bg-accent/15 text-accent-foreground ring-accent/30',
  'bg-primary/10 text-primary ring-primary/20',
]

function iconFor(index: number) {
  return props.moduleIcons[index] ?? Layers
}

function accentFor(index: number) {
  return moduleAccents[index % moduleAccents.length]
}
</script>

<template>
  <article>
    <section class="border-b border-border/70 bg-gradient-to-b from-primary/5 to-background">
      <div class="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <BaseButton to="/#proyectos" variant="ghost" size="sm" class="-ml-4">
          <ArrowLeft :size="16" aria-hidden="true" />
          {{ project.backLabel }}
        </BaseButton>

        <div class="mt-6 max-w-3xl">
          <p
            class="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary"
          >
            <span aria-hidden="true" class="size-1.5 rounded-full bg-accent" />
            {{ project.subtitle }}
          </p>
          <h1
            class="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {{ project.title }}
          </h1>
          <p class="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {{ project.description }}
          </p>
          <div class="mt-6 flex flex-wrap gap-2">
            <BaseBadge v-for="tag in project.stack" :key="tag" tone="muted">
              {{ tag }}
            </BaseBadge>
          </div>
        </div>

        <dl class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="fact in project.facts"
            :key="fact.label"
            class="rounded-card border border-border bg-card p-4 shadow-sm"
          >
            <dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {{ fact.label }}
            </dt>
            <dd class="mt-1 text-sm font-semibold text-foreground">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section aria-labelledby="modulos-title" class="py-16 sm:py-20">
      <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p
            class="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary"
          >
            <Layers :size="16" aria-hidden="true" />
            {{ project.modulesTitle }}
          </p>
          <h2
            id="modulos-title"
            class="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {{ project.modulesTitle }}
          </h2>
          <p class="mt-4 text-base leading-relaxed text-muted-foreground">
            {{ project.modulesDescription }}
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BaseCard
            v-for="(module, index) in project.modules"
            :key="module.title"
            as="article"
            class="h-full"
          >
            <span
              class="grid size-12 place-items-center rounded-2xl ring-1 ring-inset"
              :class="accentFor(index)"
              aria-hidden="true"
            >
              <component :is="iconFor(index)" :size="22" />
            </span>
            <h3 class="mt-4 text-lg font-bold text-foreground">{{ module.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ module.description }}
            </p>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li v-for="item in module.items" :key="item">
                <BaseBadge tone="muted">{{ item }}</BaseBadge>
              </li>
            </ul>
          </BaseCard>
        </div>
      </div>
    </section>

    <section aria-labelledby="privacidad-title" class="border-t border-border/70 py-12">
      <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <aside
          role="note"
          class="flex flex-col gap-4 rounded-card border border-primary/20 bg-primary/5 p-6 sm:flex-row sm:items-start"
        >
          <span
            class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20"
            aria-hidden="true"
          >
            <ShieldCheck :size="22" />
          </span>
          <div>
            <h2 id="privacidad-title" class="text-lg font-bold text-foreground">
              {{ project.privacyTitle }}
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ project.privacyNote }}
            </p>
          </div>
        </aside>
      </div>
    </section>

    <section aria-labelledby="capturas-title" class="border-t border-border/70 py-16 sm:py-20">
      <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <h2
            id="capturas-title"
            class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {{ project.galleryTitle }}
          </h2>
          <p class="mt-4 text-base leading-relaxed text-muted-foreground">
            {{ project.galleryDescription }}
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <figure
            v-for="image in project.images"
            :key="image.caption"
            class="overflow-hidden rounded-card border border-border bg-card shadow-sm"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              :width="image.width"
              :height="image.height"
              loading="lazy"
              decoding="async"
              class="h-auto w-full border-b border-border bg-muted"
            />
            <figcaption class="p-4 text-sm font-medium text-muted-foreground">
              {{ image.caption }}
            </figcaption>
          </figure>
        </div>

        <div class="mt-10">
          <BaseButton to="/#proyectos" variant="outline">
            <ArrowLeft :size="16" aria-hidden="true" />
            {{ project.backLabel }}
          </BaseButton>
        </div>
      </div>
    </section>
  </article>
</template>
