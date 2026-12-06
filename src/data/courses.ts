import type { Course } from '@/types/course'

export const courses: Course[] = [
  {
    title: 'Creación de CRM desde cero',
    description:
      'Aprende a desarrollar tu propio CRM desde cero utilizando Laravel.',
    level: 'Principiante',
    lessons: 14,
    tags: ['Laravel', 'Roles', 'Permisos', 'Administración'],
    url: 'https://www.youtube.com/watch?v=ZCyWm4ZaFlQ&list=PLDYiB4l8VPZbRlDBXZgAOxTNkCPIe4D6R',
  },
  {
    title: 'Curso Testing Básico Laravel PHP Unit',
    description:
      'Aprende los fundamentos de las pruebas unitarias (Unit Testing) en Laravel.',
    level: 'Principiante',
    lessons: 11,
    tags: ['Laravel', 'PHP Unit', 'Testing'],
    url: 'https://www.youtube.com/watch?v=ZCyWm4ZaFlQ&list=PLDYiB4l8VPZbRlDBXZgAOxTNkCPIe4D6R',
  },
  {
    title: 'Curso de Markdown',
    description:
      'Aprende las bases para dominar Markdown',
    level: 'Principiante',
    lessons: 1,
    tags: ['Markdown'],
    url: 'https://www.youtube.com/watch?v=ntT7wDaNX2E',
  },
  {
    title: 'Curso Laravel API',
    description:
      'Curso que te ayuda a entender como construir una API robusta en Laravel',
    level: 'Intermedio',
    lessons: 20,
    tags: ['Laravel', 'API'],
    url: 'https://codewithluis.gumroad.com/l/laravel-curso-construyendo-api?layout=discover&recommended_by=search',
  },
  {
    title: 'Curso Laravel Eloquent ORM',
    description:
      'Curso donde aprenderás las bases para dominar el ORM de Laravel llamado Eloquent con ejemplos prácticos',
    level: 'Intermedio',
    lessons: 42,
    tags: ['Laravel', 'ORM', 'Eloquent'],
    url: 'https://codewithluis.gumroad.com/l/curso-eloquent-desde-cero-laravel?layout=profile&recommended_by=search',
  },
]
