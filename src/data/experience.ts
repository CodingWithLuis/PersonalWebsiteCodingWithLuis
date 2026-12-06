import type { Experience } from '@/types/experience'

export const experiences: Experience[] = [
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
    achievements: [
      'Entregué más de 10 proyectos para clientes de Latinoamérica',
    ],
    tags: ['Laravel', 'Livewire', 'JavaScript'],
  },
  {
    role: 'Docente Universitario',
    company: 'Universidad de Oriente',
    period: '2023-2026',
    location: 'Hibrido',
    description:
      'Responsable de diseñar y preparar clases que se adapten a la actualidad del mundo del desarrollo de software con un enfoque práctico',
    achievements: [
      'Junto con los estudiantes desarrollamos más 15 proyectos diferentes para que cada uno de ellos tuviera nociones reales del proceso de análisis y creación de sistemas',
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
      'Más de 300 vídeos dedicados a la programación, buenas prácticas, optimización de código.',
    ],
    tags: ['Docencia', 'Guion', 'Edición', 'Comunidad'],
    current: true,
  },
]
