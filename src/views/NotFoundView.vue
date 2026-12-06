<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'

import BaseButton from '@/components/base/BaseButton.vue'
</script>

<template>
  <section
    class="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8"
  >
    <p class="font-mono text-sm font-semibold uppercase tracking-wide text-primary">404</p>
    <h1 class="mt-3 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
      Página no encontrada
    </h1>
    <p class="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
      La página que buscas no existe o cambió de lugar. Vuelve al inicio para seguir explorando.
    </p>
    <BaseButton to="/" class="mt-8">
      <ArrowLeft :size="18" aria-hidden="true" />
      Volver al inicio
    </BaseButton>
  </section>
</template>
