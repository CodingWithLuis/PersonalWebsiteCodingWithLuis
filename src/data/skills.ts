import type { Locale } from '@/i18n/types'
import type { Skill } from '@/types/skill'

const sharedSkills: Skill[] = [
  { name: 'Laravel', category: 'backend', icon: 'laravel' },
  { name: 'Symfony', category: 'backend', icon: 'symfony' },
  { name: 'PHP', category: 'backend', icon: 'php' },
  { name: 'Livewire', category: 'frontend', icon: 'livewire' },
  { name: 'C#', category: 'backend', icon: 'csharp' },
  { name: 'Vue 3', category: 'frontend', icon: 'vue' },
  { name: 'TypeScript', category: 'frontend', icon: 'typescript' },
  { name: 'Bootstrap', category: 'frontend', icon: 'bootstrap' },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'tailwind' },
  { name: 'JavaScript', category: 'frontend', icon: 'javascript' },
  { name: 'Node.js', category: 'backend', icon: 'node' },
  { name: 'REST APIs', category: 'backend', icon: 'api' },
  { name: 'PostgreSQL', category: 'database', icon: 'postgresql' },
  { name: 'MongoDB', category: 'database', icon: 'mongodb' },
  { name: 'MySQL', category: 'database', icon: 'mysql' },
  { name: 'Sqlite', category: 'database', icon: 'sqlite' },
  { name: 'Vite', category: 'tools', icon: 'vite' },
  { name: 'Git & GitHub', category: 'tools', icon: 'github' },
  { name: 'Neovim', category: 'tools', icon: 'neovim' },
]

export const skills: Record<Locale, Skill[]> = {
  es: [
    ...sharedSkills,
    { name: 'Comunicación', category: 'soft', icon: 'communication' },
    { name: 'Enseñanza', category: 'soft', icon: 'teaching' },
    { name: 'Trabajo en equipo', category: 'soft', icon: 'teamwork' },
    { name: 'Pensamiento crítico', category: 'soft', icon: 'critical-thinking' },
  ],
  en: [
    ...sharedSkills,
    { name: 'Communication', category: 'soft', icon: 'communication' },
    { name: 'Teaching', category: 'soft', icon: 'teaching' },
    { name: 'Teamwork', category: 'soft', icon: 'teamwork' },
    { name: 'Critical thinking', category: 'soft', icon: 'critical-thinking' },
  ],
}
