import type { Locale } from '@/i18n/types'
import type { Experience } from '@/types/experience'

export const experiences: Record<Locale, Experience[]> = {
  es: [
    {
      role: 'Consultor de Informática',
      company: 'Ministerio de Salud El Salvador - Asociación Salud Integral (ASI) Guatemala',
      period: '2026',
      location: 'Híbrido',
      description:
        'Implementé mejoras y módulos nuevos para el seguimiento y tratamiento de pacientes con VIH',
      achievements: [
        'Optimización de procesos existentes y generación de reportes automatizados para el mejor control del paciente',
      ],
      tags: ['Symfony', 'Docker', 'PHP'],
    },
    {
      role: 'Desarrollador Web',
      company: 'Freelance',
      period: '2020',
      location: 'Remoto',
      description:
        'Diseñé y desarrollé sistemas para negocios, acompañando al cliente desde la idea hasta la publicación y el mantenimiento. Además de optimizar y actualizar sistemas antiguos a versiones modernas',
      achievements: ['Entregué más de 10 proyectos para clientes de Latinoamérica'],
      tags: ['Laravel', 'Livewire', 'JavaScript'],
    },
    {
      role: 'Docente Universitario',
      company: 'Universidad de Oriente',
      period: '2023-2026',
      location: 'Híbrido',
      description:
        'Responsable de diseñar y preparar clases que se adapten a la actualidad del mundo del desarrollo de software con un enfoque práctico',
      achievements: [
        'Junto con los estudiantes desarrollamos más de 15 proyectos diferentes para que cada uno de ellos tuviera nociones reales del proceso de análisis y creación de sistemas',
      ],
      tags: ['JavaScript', 'Programación Web', 'Laravel', 'C#'],
      current: true,
    },
    {
      role: 'Creador de Contenido Técnico en YouTube',
      company: 'Code with Luis · YouTube',
      period: '2021 — Actualidad',
      location: 'Online',
      description:
        'Produzco cursos y tutoriales de programación en español, con un enfoque práctico y proyectos reales para quienes empiezan en el desarrollo web.',
      achievements: [
        'Más de 300 vídeos dedicados a la programación, buenas prácticas y optimización de código.',
      ],
      tags: ['Docencia', 'Guion', 'Edición', 'Comunidad'],
      current: true,
    },
  ],
  en: [
    {
      role: 'IT Consultant',
      company: 'Ministry of Health El Salvador - Asociación Salud Integral (ASI) Guatemala',
      period: '2026',
      location: 'Hybrid',
      description:
        'Implemented improvements and new modules for tracking and treating patients with HIV',
      achievements: [
        'Optimized existing processes and generated automated reports for better patient monitoring',
      ],
      tags: ['Symfony', 'Docker', 'PHP'],
    },
    {
      role: 'Web Developer',
      company: 'Freelance',
      period: '2020',
      location: 'Remote',
      description:
        'I designed and developed systems for businesses, guiding clients from the idea through launch and maintenance. I also optimized and upgraded legacy systems to modern versions',
      achievements: ['Delivered more than 10 projects for clients across Latin America'],
      tags: ['Laravel', 'Livewire', 'JavaScript'],
    },
    {
      role: 'University Lecturer',
      company: 'Universidad de Oriente',
      period: '2023-2026',
      location: 'Hybrid',
      description:
        'Responsible for designing and preparing classes aligned with the current state of software development, with a practical approach',
      achievements: [
        'Together with the students we built more than 15 different projects so each of them gained real insight into the process of analyzing and building systems',
      ],
      tags: ['JavaScript', 'Web Programming', 'Laravel', 'C#'],
      current: true,
    },
    {
      role: 'Technical Content Creator on YouTube',
      company: 'Code with Luis · YouTube',
      period: '2021 — Present',
      location: 'Online',
      description:
        'I produce Spanish-language programming courses and tutorials with a practical approach and real projects for people starting in web development.',
      achievements: ['More than 300 videos on programming, best practices and code optimization.'],
      tags: ['Teaching', 'Scriptwriting', 'Editing', 'Community'],
      current: true,
    },
  ],
}
