<script setup lang="ts">
import { computed } from 'vue'
import { Building2, Contact, MapPin, ShieldCheck } from 'lucide-vue-next'

import ProjectDetailsView from '@/components/projects/ProjectDetailsView.vue'
import { useI18n } from '@/composables/useI18n'
import { healthDirectoryProject } from '@/data/healthDirectoryProject'

const { locale } = useI18n()

const project = computed(() => healthDirectoryProject[locale.value])

const moduleIcons = [ShieldCheck, Contact, Building2, MapPin]
</script>

<template>
  <ProjectDetailsView :project="project" :module-icons="moduleIcons" />
</template>
