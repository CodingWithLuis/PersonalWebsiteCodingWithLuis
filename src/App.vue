<script setup lang="ts">
import { RouterView } from 'vue-router'

import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#contenido"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-primary focus:px-4 focus:font-semibold focus:text-primary-foreground"
    >
      Saltar al contenido
    </a>

    <TheHeader />

    <main id="contenido" tabindex="-1" class="flex-1 outline-none">
      <RouterView />
    </main>

    <TheFooter />
  </div>
</template>
