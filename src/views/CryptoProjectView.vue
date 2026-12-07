<script setup lang="ts">
import { computed } from 'vue'
import { Bitcoin, ShieldCheck, UserCheck, UserCog } from 'lucide-vue-next'

import ProjectDetailsView from '@/components/projects/ProjectDetailsView.vue'
import { useI18n } from '@/composables/useI18n'
import { cryptoProject } from '@/data/cryptoProject'

const { locale } = useI18n()

const project = computed(() => cryptoProject[locale.value])

const moduleIcons = [ShieldCheck, UserCog, UserCheck, Bitcoin]
</script>

<template>
  <ProjectDetailsView :project="project" :module-icons="moduleIcons" />
</template>
