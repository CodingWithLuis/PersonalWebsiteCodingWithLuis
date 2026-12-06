import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    title: 'Voltax ERP',
    description:
      'Voltax ERP es un sistema de gestión empresarial en la nube diseñado para optimizar y centralizar las operaciones de negocios en El Salvador. Permite administrar ventas, compras, inventarios, productos, facturación electrónica y múltiples sucursales desde una sola plataforma, con información actualizada en tiempo real y acceso desde cualquier lugar. Su objetivo es facilitar la toma de decisiones, mejorar el control administrativo y aumentar la eficiencia de tu empresa mediante herramientas tecnológicas intuitivas y adaptadas a las necesidades del mercado salvadoreño',
    tags: ['Laravel', 'Livewire', 'Queues', 'Reportes', 'Nube', 'Servidores'],
    year: 2024,
    demoUrl: '',
    repoUrl: '',
    featured: true,
  },
  {
    title: 'Sistema para control de certificados',
    description:
      'Sistema desarrollado con Laravel 11, Livewire 3, Alpine.js, permite controlar capacitaciones de personal, emitir certificados a las personas aprobadas en cada curso, renovación de certificados, controlar instructores, etc',
    tags: ['Laravel', 'Livewire', 'Proyecto para Cliente'],
    year: 2025,
    demoUrl: '',
    repoUrl: '',
  },
  {
    title: 'Sistema para gestión de personal y criptomonedas',
    description:
      'Sistema que permite la gestión de los empleados, además permite llevar el registro de las compras de criptomonedas realizadas por los clientes, bloqueo de usuarios, etc.',
    tags: ['Laravel', 'Javascript', 'Bootstrap', 'Proyecto para Cliente'],
    year: 2021,
    repoUrl: '',
  },
  {
    title: 'Sistema de Gestión de Ferreterías',
    description:
      'Sistema creado en ASP.net con los estudiantes de cuarto de la carrera de ingenería de desarrollo de software, donde se implementó arquitectura MVC, buenas prácticas, validaciones, etc',
    tags: ['Proyecto con estudiantes', 'ASP.net', 'C#', 'Bootstrap'],
    year: 2024,
    demoUrl: '',
  },
  {
    title: 'Sistema de Gestión de Bibliotecas',
    description:
      'Sistema creado en C# con Windows Form con los estudiantes de segundo año de la carrera de ingeniería de desarrolla de software donde se descata el uso de inyección de dependencias, SQL Server, arquitectura por capas, etc',
    tags: ['Proyecto con estudiantes', 'Windows Form', 'C#'],
    year: 2024,
    demoUrl: '',
    repoUrl: '',
  },
]
