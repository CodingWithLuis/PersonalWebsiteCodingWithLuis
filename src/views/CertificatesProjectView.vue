<script setup lang="ts">
import { computed } from 'vue'
import { Award, Building2, GraduationCap, Users } from 'lucide-vue-next'

import ProjectDetailsView from '@/components/projects/ProjectDetailsView.vue'
import { useI18n } from '@/composables/useI18n'
import { certificatesProject } from '@/data/certificatesProject'

const { locale } = useI18n()

const project = computed(() => certificatesProject[locale.value])

const moduleIcons = [GraduationCap, Award, Users, Building2]
</script>

<template>
  <ProjectDetailsView :project="project" :module-icons="moduleIcons" />
</template>
