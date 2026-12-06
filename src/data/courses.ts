import type { Locale } from '@/i18n/types'
import type { Course } from '@/types/course'

export const courses: Record<Locale, Course[]> = {
  es: [
    {
      title: 'Creación de CRM desde cero',
      description: 'Aprende a desarrollar tu propio CRM desde cero utilizando Laravel.',
      level: 'beginner',
      lessons: 14,
      tags: ['Laravel', 'Roles', 'Permisos', 'Administración'],
      url: 'https://www.youtube.com/watch?v=ZCyWm4ZaFlQ&list=PLDYiB4l8VPZbRlDBXZgAOxTNkCPIe4D6R',
    },
    {
      title: 'Curso Testing Básico Laravel PHP Unit',
      description: 'Aprende los fundamentos de las pruebas unitarias (Unit Testing) en Laravel.',
      level: 'beginner',
      lessons: 11,
      tags: ['Laravel', 'PHP Unit', 'Testing'],
      url: 'https://www.youtube.com/watch?v=ZCyWm4ZaFlQ&list=PLDYiB4l8VPZbRlDBXZgAOxTNkCPIe4D6R',
    },
    {
      title: 'Curso de Markdown',
      description: 'Aprende las bases para dominar Markdown',
      level: 'beginner',
      lessons: 1,
      tags: ['Markdown'],
      url: 'https://www.youtube.com/watch?v=ntT7wDaNX2E',
    },
    {
      title: 'Curso Laravel API',
      description: 'Curso que te ayuda a entender como construir una API robusta en Laravel',
      level: 'intermediate',
      lessons: 20,
      tags: ['Laravel', 'API'],
      url: 'https://codewithluis.gumroad.com/l/laravel-curso-construyendo-api?layout=discover&recommended_by=search',
    },
    {
      title: 'Curso Laravel Eloquent ORM',
      description:
        'Curso donde aprenderás las bases para dominar el ORM de Laravel llamado Eloquent con ejemplos prácticos',
      level: 'intermediate',
      lessons: 42,
      tags: ['Laravel', 'ORM', 'Eloquent'],
      url: 'https://codewithluis.gumroad.com/l/curso-eloquent-desde-cero-laravel?layout=profile&recommended_by=search',
    },
  ],
  en: [
    {
      title: 'Building a CRM from scratch',
      description: 'Learn how to build your own CRM from scratch using Laravel.',
      level: 'beginner',
      lessons: 14,
      tags: ['Laravel', 'Roles', 'Permissions', 'Administration'],
      url: 'https://www.youtube.com/watch?v=ZCyWm4ZaFlQ&list=PLDYiB4l8VPZbRlDBXZgAOxTNkCPIe4D6R',
    },
    {
      title: 'Laravel PHP Unit Basic Testing Course',
      description: 'Learn the fundamentals of unit testing in Laravel.',
      level: 'beginner',
      lessons: 11,
      tags: ['Laravel', 'PHP Unit', 'Testing'],
      url: 'https://www.youtube.com/watch?v=ZCyWm4ZaFlQ&list=PLDYiB4l8VPZbRlDBXZgAOxTNkCPIe4D6R',
    },
    {
      title: 'Markdown Course',
      description: 'Learn the foundations to master Markdown',
      level: 'beginner',
      lessons: 1,
      tags: ['Markdown'],
      url: 'https://www.youtube.com/watch?v=ntT7wDaNX2E',
    },
    {
      title: 'Laravel API Course',
      description: 'A course that helps you understand how to build a robust API in Laravel',
      level: 'intermediate',
      lessons: 20,
      tags: ['Laravel', 'API'],
      url: 'https://codewithluis.gumroad.com/l/laravel-curso-construyendo-api?layout=discover&recommended_by=search',
    },
    {
      title: 'Laravel Eloquent ORM Course',
      description:
        'A course where you will learn the foundations to master the Laravel ORM called Eloquent with practical examples',
      level: 'intermediate',
      lessons: 42,
      tags: ['Laravel', 'ORM', 'Eloquent'],
      url: 'https://codewithluis.gumroad.com/l/curso-eloquent-desde-cero-laravel?layout=profile&recommended_by=search',
    },
  ],
}
