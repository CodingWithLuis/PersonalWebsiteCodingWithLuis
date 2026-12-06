<script setup lang="ts">
import { computed } from 'vue'
import { Youtube, BadgeCheck, ArrowUpRight, Bell } from 'lucide-vue-next'

import BaseButton from '@/components/base/BaseButton.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import { useI18n } from '@/composables/useI18n'
import { youtubeChannel } from '@/data/youtube'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const { t, locale } = useI18n()
const channel = computed(() => youtubeChannel[locale.value])
</script>

<template>
  <BaseSection
    id="youtube"
    :eyebrow="t.youtube.eyebrow"
    :title="t.youtube.title"
    :description="channel.description"
    :heading-level="headingLevel"
  >
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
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

        <div class="relative flex items-center gap-4">
          <span
            class="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary-foreground/15 text-primary-foreground ring-1 ring-inset ring-primary-foreground/25"
            aria-hidden="true"
          >
            <Youtube :size="32" />
          </span>
          <div class="min-w-0">
            <p class="flex items-center gap-1.5 text-lg font-bold sm:text-xl">
              {{ channel.name }}
              <BadgeCheck :size="18" :aria-label="t.youtube.verified" />
            </p>
            <p class="text-sm text-primary-foreground">{{ channel.handle }}</p>
          </div>
        </div>

        <div class="relative mt-5 flex flex-wrap gap-2">
          <span
            v-for="topic in channel.topics"
            :key="topic"
            class="rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-medium ring-1 ring-inset ring-primary-foreground/20"
          >
            {{ topic }}
          </span>
        </div>

        <div class="relative mt-6 flex flex-col gap-3 sm:flex-row">
          <BaseButton :href="channel.url" variant="accent" size="sm">
            <Bell :size="16" aria-hidden="true" />
            {{ t.youtube.subscribe }}
          </BaseButton>
          <a
            :href="channel.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
          >
            {{ t.youtube.allVideos }}
            <ArrowUpRight :size="16" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </BaseSection>
</template>
