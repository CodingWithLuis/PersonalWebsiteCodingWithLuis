export type SkillCategory = 'frontend' | 'backend' | 'tools' | 'soft' | 'database'

export type SkillIcon =
  | 'laravel'
  | 'php'
  | 'symfony'
  | 'livewire'
  | 'csharp'
  | 'neovim'
  | 'vue'
  | 'typescript'
  | 'tailwind'
  | 'javascript'
  | 'node'
  | 'api'
  | 'postgresql'
  | 'mysql'
  | 'vite'
  | 'github'
  | 'communication'
  | 'teaching'
  | 'teamwork'
  | 'critical-thinking'

export interface Skill {
  name: string
  category: SkillCategory
  icon: SkillIcon
}
