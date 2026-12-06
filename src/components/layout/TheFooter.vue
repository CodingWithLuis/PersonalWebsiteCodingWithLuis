<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Youtube } from 'lucide-vue-next'

import BaseSocialIcon from '@/components/base/BaseSocialIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { getNavigation, getProfile, getSocials } from '@/data/site'
import { youtubeChannel } from '@/data/youtube'

const { t, locale } = useI18n()

const profile = computed(() => getProfile(locale.value))
const navigation = computed(() => getNavigation(locale.value))
const socials = computed(() => getSocials(locale.value))
const channel = computed(() => youtubeChannel[locale.value])
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border bg-card/60">
    <div class="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div class="max-w-sm">
          <RouterLink to="/" class="flex min-h-11 items-center gap-2.5 font-bold text-foreground">
            <span
              class="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-black text-primary-foreground"
              aria-hidden="true"
            >
              {{ profile.initials }}
            </span>
            <span class="text-lg">{{ profile.name }}</span>
          </RouterLink>
          <p class="mt-4 text-sm leading-relaxed text-muted-foreground">
            {{ profile.tagline }}
          </p>
        </div>

        <div>
          <h2 class="text-sm font-semibold uppercase tracking-wide text-foreground">
            {{ t.footer.sections }}
          </h2>
          <ul class="mt-4 space-y-2">
            <li v-for="link in navigation" :key="link.to">
              <RouterLink
                :to="link.to"
                class="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="text-sm font-semibold uppercase tracking-wide text-foreground">
            {{ t.footer.findMe }}
          </h2>
          <div class="mt-4 flex flex-wrap gap-2">
            <a
              v-for="social in socials"
              :key="social.icon"
              :href="social.url"
              :target="social.url.startsWith('http') ? '_blank' : undefined"
              :rel="social.url.startsWith('http') ? 'noopener noreferrer' : undefined"
              :aria-label="social.label"
              class="grid size-11 place-items-center rounded-full border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary"
            >
              <BaseSocialIcon :name="social.icon" />
            </a>
          </div>
          <a
            :href="channel.url"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            <Youtube :size="18" aria-hidden="true" />
            {{ channel.handle }}
          </a>
        </div>
      </div>

      <div
        class="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© {{ year }} {{ profile.name }}. {{ t.footer.rights }}</p>
        <p>{{ t.footer.builtWith }}</p>
      </div>
    </div>
  </footer>
</template>
