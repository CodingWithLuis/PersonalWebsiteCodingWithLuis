<script setup lang="ts">
import { computed } from 'vue'
import { Check, Briefcase, ArrowUpRight, GraduationCap } from 'lucide-vue-next'

import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseSection from '@/components/base/BaseSection.vue'
import { useI18n } from '@/composables/useI18n'
import { experiences } from '@/data/experience'
import { getProfile } from '@/data/site'

withDefaults(defineProps<{ headingLevel?: 1 | 2 }>(), { headingLevel: 2 })

const { t, locale } = useI18n()

const profile = computed(() => getProfile(locale.value))
const list = computed(() => experiences[locale.value])

const facts = computed(() => [
  { icon: Briefcase, label: t.value.about.focusLabel, value: t.value.about.focusValue },
  {
    icon: GraduationCap,
    label: t.value.about.availabilityLabel,
    value: t.value.about.availabilityValue,
  },
])
</script>

<template>
  <BaseSection
    id="sobre-mi"
    :eyebrow="t.about.eyebrow"
    :title="t.about.title"
    :description="profile.bio"
    :heading-level="headingLevel"
  >
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
      <div class="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <BaseCard>
          <h3 class="text-lg font-bold text-foreground">{{ t.about.summary }}</h3>
          <ul class="mt-5 space-y-4">
            <li v-for="fact in facts" :key="fact.label" class="flex gap-3">
              <span
                class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
              >
                <component :is="fact.icon" :size="18" aria-hidden="true" />
              </span>
              <span>
                <span
                  class="block text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  {{ fact.label }}
                </span>
                <span class="block text-sm font-medium text-foreground">{{ fact.value }}</span>
              </span>
            </li>
          </ul>

          <div class="mt-6 border-t border-border pt-6">
            <h3 class="text-sm font-semibold uppercase tracking-wide text-foreground">
              {{ t.about.contributions }}
            </h3>
            <ul class="mt-4 space-y-3">
              <li
                v-for="strength in t.about.strengths"
                :key="strength"
                class="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
              >
                <Check :size="16" aria-hidden="true" class="mt-0.5 shrink-0 text-primary" />
                {{ strength }}
              </li>
            </ul>
          </div>

          <BaseButton to="#contacto" variant="secondary" size="sm" class="mt-6 w-full">
            {{ t.about.talkCta }}
            <ArrowUpRight :size="16" aria-hidden="true" />
          </BaseButton>
          <BaseButton to="#docencia" variant="outline" size="sm" class="mt-3 w-full">
            <GraduationCap :size="16" aria-hidden="true" />
            {{ t.about.teachingCta }}
          </BaseButton>
        </BaseCard>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {{ t.about.career }}
        </h3>
        <ol class="mt-4 space-y-5">
          <li v-for="experience in list" :key="`${experience.company}-${experience.period}`">
            <BaseCard as="article" class="relative overflow-hidden">
              <span
                v-if="experience.current"
                class="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success ring-1 ring-inset ring-success/20"
              >
                <span aria-hidden="true" class="size-1.5 rounded-full bg-success" />
                {{ t.about.current }}
              </span>

              <div class="flex items-start gap-4">
                <span
                  class="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary"
                  aria-hidden="true"
                >
                  <Briefcase :size="20" />
                </span>
                <div class="min-w-0">
                  <h4 class="text-base font-bold text-foreground sm:text-lg">
                    {{ experience.role }}
                  </h4>
                  <p class="text-sm font-medium text-primary">{{ experience.company }}</p>
                  <p class="mt-1 text-xs text-muted-foreground">
                    {{ experience.period }} · {{ experience.location }}
                  </p>
                </div>
              </div>

              <p class="mt-4 text-sm leading-relaxed text-muted-foreground">
                {{ experience.description }}
              </p>

              <ul class="mt-4 space-y-2">
                <li
                  v-for="achievement in experience.achievements"
                  :key="achievement"
                  class="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <Check :size="16" aria-hidden="true" class="mt-0.5 shrink-0 text-primary" />
                  {{ achievement }}
                </li>
              </ul>

              <div class="mt-4 flex flex-wrap gap-2">
                <BaseBadge v-for="tag in experience.tags" :key="tag" tone="muted">
                  {{ tag }}
                </BaseBadge>
              </div>
            </BaseCard>
          </li>
        </ol>
      </div>
    </div>
  </BaseSection>
</template>
