<script setup lang="ts">
import { computed } from 'vue'
import { Mail, MapPin, ArrowUpRight, Sparkles } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import BaseSocialIcon from '@/components/base/BaseSocialIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { getProfile, getSocials } from '@/data/site'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const { t, locale } = useI18n()
const profile = computed(() => getProfile(locale.value))
const socials = computed(() => getSocials(locale.value))
</script>

<template>
  <BaseSection
    id="contacto"
    :eyebrow="t.contact.eyebrow"
    :title="t.contact.title"
    :description="t.contact.description"
    align="center"
    :heading-level="headingLevel"
  >
    <BaseCard class="relative overflow-hidden p-0">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-16 size-56 rounded-full bg-secondary/15 blur-3xl"
      />

      <div class="relative grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <BaseBadge tone="primary">
            <span aria-hidden="true" class="size-2 rounded-full bg-success" />
            {{ profile.availability }}
          </BaseBadge>

          <h3 class="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {{ t.contact.emailHeading }}
          </h3>

          <a
            :href="`mailto:${profile.email}`"
            class="mt-4 inline-flex items-center gap-3 text-lg font-semibold text-primary hover:text-primary-hover sm:text-xl"
          >
            <span
              class="grid size-11 place-items-center rounded-xl bg-primary/10"
              aria-hidden="true"
            >
              <Mail :size="20" />
            </span>
            {{ profile.email }}
          </a>

          <p class="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin :size="16" aria-hidden="true" class="text-primary" />
            {{ profile.location }}
          </p>

          <div class="mt-6 flex flex-col gap-3 sm:flex-row">
            <BaseButton :href="`mailto:${profile.email}`" variant="primary">
              {{ t.contact.emailCta }}
              <ArrowUpRight :size="18" aria-hidden="true" />
            </BaseButton>
            <BaseButton to="#proyectos" variant="ghost">
              <Sparkles :size="18" aria-hidden="true" />
              {{ t.contact.workCta }}
            </BaseButton>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {{ t.contact.findMeHeading }}
          </h3>
          <ul class="mt-4 space-y-2">
            <li v-for="social in socials" :key="social.icon">
              <a
                :href="social.url"
                :target="social.url.startsWith('http') ? '_blank' : undefined"
                :rel="social.url.startsWith('http') ? 'noopener noreferrer' : undefined"
                class="group flex min-h-11 items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 py-3 hover:border-primary/50"
              >
                <span class="flex items-center gap-3 text-sm font-semibold text-foreground">
                  <span class="text-muted-foreground group-hover:text-primary">
                    <BaseSocialIcon :name="social.icon" :size="18" />
                  </span>
                  {{ social.label }}
                </span>
                <ArrowUpRight
                  :size="18"
                  aria-hidden="true"
                  class="text-muted-foreground group-hover:text-primary"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </BaseCard>
  </BaseSection>
</template>
