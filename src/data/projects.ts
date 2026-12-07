import type { Locale } from '@/i18n/types'
import type { Project } from '@/types/project'

export const projects: Record<Locale, Project[]> = {
  es: [
    {
      title: 'Voltax ERP',
      description:
        'Voltax ERP es un sistema de gestión empresarial en la nube diseñado para optimizar y centralizar las operaciones de negocios en El Salvador. Permite administrar ventas, compras, inventarios, productos, facturación electrónica y múltiples sucursales desde una sola plataforma, con información actualizada en tiempo real y acceso desde cualquier lugar. Su objetivo es facilitar la toma de decisiones, mejorar el control administrativo y aumentar la eficiencia de tu empresa mediante herramientas tecnológicas intuitivas y adaptadas a las necesidades del mercado salvadoreño. Para poder usar el demo me puedes escribir y te dare credenciales para que lo pruebes.',
      tags: ['Laravel', 'Livewire', 'Queues', 'Reportes', 'Nube', 'Servidores'],
      year: 2024,
      demoUrl: 'https://demo.websolutionsv.com/',
      moreInfoUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      title: 'Sistema para control de certificados',
      description:
        'Sistema desarrollado con Laravel 11, Livewire 3, Alpine.js, permite controlar capacitaciones de personal, emitir certificados a las personas aprobadas en cada curso, renovación de certificados, controlar instructores, etc',
      tags: ['Laravel', 'Livewire', 'Proyecto para Cliente en Colombia'],
      year: 2025,
      demoUrl: '',
      repoUrl: '',
      moreInfoUrl: '/proyectos/certificados',
    },
    {
      title: 'Sistema para gestión de personal y criptomonedas',
      description:
        'Sistema que permite la gestión de los empleados, además permite llevar el registro de las compras de criptomonedas realizadas por los clientes, bloqueo de usuarios, etc.',
      tags: ['Laravel', 'Javascript', 'Bootstrap', 'Proyecto para Cliente en Chile'],
      year: 2021,
      moreInfoUrl: '/proyectos/criptomonedas',
      repoUrl: '',
    },
    {
      title: 'Sistema de directorio de proveedores de salud',
      description:
        'Sistema que permite administrar un directorio de proveedores de salud: contactos con su NPI, instalaciones, redes de proveedores (IDN), direcciones, estados y ciudades, con búsqueda, filtros y exportación de registros.',
      tags: ['Laravel', 'Livewire', 'Alpine.js', 'Proyecto para Cliente en Estados Unidos'],
      year: 2025,
      moreInfoUrl: '/proyectos/directorio-proveedores',
      repoUrl: '',
    },
    {
      title: 'Sistema de Gestión de Ferreterías',
      description:
        'Sistema creado en ASP.net con los estudiantes de cuarto de la carrera de ingeniería de desarrollo de software, donde se implementó arquitectura MVC, buenas prácticas, validaciones, etc',
      tags: ['Proyecto con estudiantes', 'ASP.net', 'C#', 'Bootstrap'],
      year: 2024,
      demoUrl: '',
    },
    {
      title: 'Sistema de Gestión de Bibliotecas',
      description:
        'Sistema creado en C# con Windows Form con los estudiantes de segundo año de la carrera de ingeniería de desarrollo de software donde se destaca el uso de inyección de dependencias, SQL Server, arquitectura por capas, etc',
      tags: ['Proyecto con estudiantes', 'Windows Form', 'C#'],
      year: 2024,
      demoUrl: '',
      repoUrl: '',
    },
  ],
  en: [
    {
      title: 'Voltax ERP',
      description:
        'Voltax ERP is a cloud-based business management system designed to optimize and centralize business operations in El Salvador. It lets you manage sales, purchases, inventory, products, electronic invoicing and multiple branches from a single platform, with real-time information and access from anywhere. Its goal is to make decision-making easier, improve administrative control and increase your company efficiency through intuitive technology adapted to the needs of the Salvadoran market',
      tags: ['Laravel', 'Livewire', 'Queues', 'Reports', 'Cloud', 'Servers'],
      year: 2024,
      demoUrl: 'https://demo.websolutionsv.com/',
      repoUrl: '',
      featured: true,
    },
    {
      title: 'Certificate management system',
      description:
        'System built with Laravel 11, Livewire 3 and Alpine.js. It allows you to manage staff training, issue certificates to people who pass each course, renew certificates, manage instructors and more',
      tags: ['Laravel', 'Livewire', 'Project for a client in Chile'],
      year: 2025,
      demoUrl: '',
      repoUrl: '',
      moreInfoUrl: '/proyectos/certificados',
    },
    {
      title: 'Staff and cryptocurrency management system',
      description:
        'System that allows employee management and also keeps a record of cryptocurrency purchases made by clients, user blocking and more.',
      tags: ['Laravel', 'Javascript', 'Bootstrap', 'Project for a client in Colombia'],
      year: 2021,
      moreInfoUrl: '/proyectos/criptomonedas',
      repoUrl: '',
    },
    {
      title: 'Healthcare provider directory system',
      description:
        'System that manages a healthcare provider directory: contacts with their NPI, facilities, provider networks (IDN), addresses, states and cities, with search, filters and record export.',
      tags: ['Laravel', 'Livewire', 'Alpine.js', 'Project for a client in the United States'],
      year: 2025,
      moreInfoUrl: '/proyectos/directorio-proveedores',
      repoUrl: '',
    },
    {
      title: 'Hardware store management system',
      description:
        'System built in ASP.net with fourth-year software engineering students, implementing MVC architecture, best practices, validations and more',
      tags: ['Student project', 'ASP.net', 'C#', 'Bootstrap'],
      year: 2024,
      demoUrl: '',
    },
    {
      title: 'Library management system',
      description:
        'System built in C# with Windows Forms with second-year software engineering students, highlighting the use of dependency injection, SQL Server, layered architecture and more',
      tags: ['Student project', 'Windows Form', 'C#'],
      year: 2024,
      demoUrl: '',
      repoUrl: '',
    },
  ],
}
