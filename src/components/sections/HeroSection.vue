<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDown, ArrowUpRight, Sparkles, Briefcase, SquarePlay } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseSocialIcon from '@/components/base/BaseSocialIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { getProfile, getSocials } from '@/data/site'
import { youtubeChannel } from '@/data/youtube'

const { t, locale } = useI18n()

const profile = computed(() => getProfile(locale.value))
const socials = computed(() => getSocials(locale.value))
const channel = computed(() => youtubeChannel[locale.value])
const stats = computed(() => [
  {
    icon: Briefcase,
    value: `${profile.value.yearsOfExperience}+`,
    label: t.value.hero.stats.experience,
  },
  {
    icon: Sparkles,
    value: `${profile.value.projectsDelivered}+`,
    label: t.value.hero.stats.projects,
  },
  {
    icon: SquarePlay,
    value: `${profile.value.videosCreated}+`,
    label: t.value.hero.stats.videos,
  },
])
</script>

<template>
  <section id="inicio" aria-labelledby="inicio-title" class="relative overflow-hidden">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full bg-primary/20 blur-3xl motion-safe:animate-float-slow sm:size-96"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-32 -left-24 size-72 rounded-full bg-secondary/20 blur-3xl motion-safe:animate-float"
    />

    <div
      class="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:py-28"
    >
      <div>
        <h1
          id="inicio-title"
          class="mt-6 text-4xl font-black leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          {{ t.hero.greeting }} {{ profile.name }}.
          <span
            class="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            {{ t.hero.headline }}
          </span>
        </h1>

        <p class="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {{ profile.tagline }}
        </p>

        <p
          class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-muted-foreground"
        >
          <span aria-hidden="true" class="text-border">·</span>
          <span>{{ profile.role }}</span>
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <BaseButton to="#proyectos" variant="primary">
            {{ t.hero.projectsCta }}
            <ArrowDown :size="18" aria-hidden="true" />
          </BaseButton>
          <BaseButton to="#cursos" variant="outline">
            {{ t.hero.coursesCta }}
            <ArrowUpRight :size="18" aria-hidden="true" />
          </BaseButton>
        </div>

        <div class="mt-8 flex items-center gap-3">
          <span class="text-sm font-medium text-muted-foreground">{{ t.hero.follow }}</span>
          <div class="flex gap-2">
            <a
              v-for="social in socials"
              :key="social.icon"
              :href="social.url"
              :target="social.url.startsWith('http') ? '_blank' : undefined"
              :rel="social.url.startsWith('http') ? 'noopener noreferrer' : undefined"
              :aria-label="social.label"
              class="grid size-11 place-items-center rounded-full border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
            >
              <BaseSocialIcon :name="social.icon" :size="18" />
            </a>
          </div>
        </div>
      </div>

      <div class="relative">
        <div
          aria-hidden="true"
          class="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-primary/15 to-secondary/15 blur-2xl"
        />
        <div class="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-8">
          <div class="flex items-center gap-4">
            <span
              class="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-2xl font-black text-primary-foreground"
              aria-hidden="true"
            >
              {{ profile.initials }}
            </span>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-lg font-bold text-foreground">{{ profile.name }}</p>
                <BaseBadge tone="accent">{{ t.hero.available }}</BaseBadge>
              </div>
              <p class="text-sm text-muted-foreground">{{ profile.role }}</p>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-3 gap-3">
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="rounded-xl border border-border bg-muted/60 p-3 text-center"
            >
              <component
                :is="stat.icon"
                :size="18"
                aria-hidden="true"
                class="mx-auto text-primary"
              />
              <p class="mt-2 text-xl font-bold text-foreground">{{ stat.value }}</p>
              <p class="mt-0.5 text-xs leading-tight text-muted-foreground">{{ stat.label }}</p>
            </div>
          </div>

          <div class="mt-6 rounded-xl border border-border bg-background p-4">
            <p class="font-mono text-xs text-muted-foreground">
              <span class="text-secondary">const</span>
              <span class="text-foreground"> stack</span>
              <span class="text-muted-foreground"> = </span>
              <span class="text-primary">['Laravel', 'Livewire', 'Tailwind']</span>
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <BaseBadge tone="secondary">Laravel</BaseBadge>
              <BaseBadge tone="muted">Livewire</BaseBadge>
              <BaseBadge tone="primary">Tailwind CSS</BaseBadge>
              <BaseBadge tone="secondary">C#</BaseBadge>
              <BaseBadge tone="muted">Bootstrap</BaseBadge>
            </div>
          </div>

          <a
            :href="channel.url"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary"
          >
            <span class="flex items-center gap-3">
              <SquarePlay :size="22" aria-hidden="true" class="text-danger" />
              <span>
                <span class="block text-sm font-semibold text-foreground">{{ channel.name }}</span>
                <span class="block text-xs text-muted-foreground">
                  {{ channel.totalVideos }}+ {{ t.hero.videosSuffix }}
                </span>
              </span>
            </span>
            <ArrowUpRight :size="18" aria-hidden="true" class="text-muted-foreground" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
