import type { Locale } from '@/i18n/types'
import type { ProjectDetails, ProjectDetailsImage } from '@/types/projectDetails'

import certificates from '@/assets/images/projects/certificates/certificates.jpg'
import companies from '@/assets/images/projects/certificates/companies.jpg'
import educationLevels from '@/assets/images/projects/certificates/education_levels.jpg'
import legalRepresentative from '@/assets/images/projects/certificates/legal_representative.jpg'
import levels from '@/assets/images/projects/certificates/levels.jpg'
import students from '@/assets/images/projects/certificates/students.jpg'
import trainers from '@/assets/images/projects/certificates/trainers.jpg'

interface ImageContent {
  alt: string
  caption: string
  width: number
  height: number
}

function buildImage(src: string, content: ImageContent): ProjectDetailsImage {
  return { src, ...content }
}

const imageSources = {
  levels,
  educationLevels,
  certificates,
  students,
  trainers,
  companies,
  legalRepresentative,
}

export const certificatesProject: Record<Locale, ProjectDetails> = {
  es: {
    title: 'Sistema para control de certificados',
    subtitle: 'Proyecto para cliente en Colombia',
    description:
      'Sistema desarrollado para un cliente en Colombia con Laravel 11, Livewire 3 y Alpine.js. Permite controlar las capacitaciones del personal, emitir certificados a las personas aprobadas en cada curso, gestionar renovaciones y administrar instructores, empresas y niveles educativos. Los datos mostrados en este portafolio son ficticios.',
    backLabel: 'Volver a proyectos',
    stack: ['Laravel', 'Livewire', 'Alpine.js', 'Proyecto para cliente'],
    facts: [
      { label: 'Año', value: '2025' },
      { label: 'Cliente', value: 'Cliente en Colombia' },
      { label: 'Alcance', value: 'Desarrollo fullstack' },
      { label: 'Enfoque', value: 'Capacitación y certificación' },
    ],
    modulesTitle: 'Módulos principales',
    modulesDescription:
      'El sistema se organiza en módulos que agrupan la capacitación del personal y la emisión de certificados. Cada módulo cuenta con búsqueda, filtros y control de registros.',
    modules: [
      {
        title: 'Capacitaciones y niveles',
        description:
          'Administración de los niveles, niveles educativos y capacitaciones disponibles para organizar la formación del personal.',
        items: ['Niveles', 'Niveles educativos', 'Capacitaciones'],
      },
      {
        title: 'Certificados',
        description:
          'Emisión de certificados a las personas aprobadas en cada curso, control de renovaciones y consulta del historial.',
        items: ['Emisión de certificados', 'Renovaciones', 'Historial de certificados'],
      },
      {
        title: 'Estudiantes',
        description:
          'Registro de estudiantes con el estado de aprobación de cada capacitación y el detalle de sus certificados.',
        items: ['Estudiantes', 'Aprobados', 'Estado de los estudiantes'],
      },
      {
        title: 'Instructores y empresas',
        description:
          'Administración de los instructores que imparten las capacitaciones, las empresas participantes y su representante legal.',
        items: ['Instructores', 'Empresas', 'Representante legal'],
      },
    ],
    galleryTitle: 'Capturas del sistema',
    galleryDescription:
      'Vistas de los módulos más representativos: niveles, certificados, estudiantes, instructores, empresas y representante legal.',
    images: [
      buildImage(imageSources.levels, {
        alt: 'Administración de niveles de capacitación',
        caption: 'Niveles',
        width: 1531,
        height: 807,
      }),
      buildImage(imageSources.educationLevels, {
        alt: 'Administración de niveles educativos',
        caption: 'Niveles educativos',
        width: 1490,
        height: 830,
      }),
      buildImage(imageSources.certificates, {
        alt: 'Listado y control de certificados emitidos',
        caption: 'Certificados',
        width: 1545,
        height: 416,
      }),
      buildImage(imageSources.students, {
        alt: 'Listado de estudiantes y su estado de aprobación',
        caption: 'Estudiantes',
        width: 1531,
        height: 823,
      }),
      buildImage(imageSources.trainers, {
        alt: 'Administración de instructores de las capacitaciones',
        caption: 'Instructores',
        width: 1534,
        height: 666,
      }),
      buildImage(imageSources.companies, {
        alt: 'Administración de empresas participantes',
        caption: 'Empresas',
        width: 1511,
        height: 740,
      }),
      buildImage(imageSources.legalRepresentative, {
        alt: 'Administración de representantes legales de las empresas',
        caption: 'Representante legal',
        width: 1533,
        height: 732,
      }),
    ],
    privacyTitle: 'Aviso de datos ficticios',
    privacyNote:
      'Los datos mostrados en este portafolio son ficticios y no corresponden a información real del cliente. Las imágenes se incluyen únicamente con fines demostrativos y no contienen datos sensibles.',
  },
  en: {
    title: 'Certificate management system',
    subtitle: 'Client project in Colombia',
    description:
      'System built for a client in Colombia with Laravel 11, Livewire 3 and Alpine.js. It allows you to manage staff training, issue certificates to people who pass each course, handle renewals and administer instructors, companies and education levels. The data shown in this portfolio is fictional.',
    backLabel: 'Back to projects',
    stack: ['Laravel', 'Livewire', 'Alpine.js', 'Client project'],
    facts: [
      { label: 'Year', value: '2025' },
      { label: 'Client', value: 'Client in Colombia' },
      { label: 'Scope', value: 'Fullstack development' },
      { label: 'Focus', value: 'Training and certification' },
    ],
    modulesTitle: 'Main modules',
    modulesDescription:
      'The system is organized into modules that group staff training and certificate issuance. Each module includes search, filters and record management.',
    modules: [
      {
        title: 'Training and levels',
        description:
          'Administration of levels, education levels and the training programs available to organize staff development.',
        items: ['Levels', 'Education levels', 'Training programs'],
      },
      {
        title: 'Certificates',
        description:
          'Issuance of certificates to people who pass each course, renewal management and history lookup.',
        items: ['Certificate issuance', 'Renewals', 'Certificate history'],
      },
      {
        title: 'Students',
        description:
          'Student records with the approval status of each training program and the details of their certificates.',
        items: ['Students', 'Approved', 'Student status'],
      },
      {
        title: 'Instructors and companies',
        description:
          'Administration of the instructors who teach the training programs, the participating companies and their legal representative.',
        items: ['Instructors', 'Companies', 'Legal representative'],
      },
    ],
    galleryTitle: 'System screenshots',
    galleryDescription:
      'Views of the most representative modules: levels, certificates, students, instructors, companies and legal representative.',
    images: [
      buildImage(imageSources.levels, {
        alt: 'Training level administration',
        caption: 'Levels',
        width: 1531,
        height: 807,
      }),
      buildImage(imageSources.educationLevels, {
        alt: 'Education level administration',
        caption: 'Education levels',
        width: 1490,
        height: 830,
      }),
      buildImage(imageSources.certificates, {
        alt: 'Issued certificates list and control',
        caption: 'Certificates',
        width: 1545,
        height: 416,
      }),
      buildImage(imageSources.students, {
        alt: 'Student list and approval status',
        caption: 'Students',
        width: 1531,
        height: 823,
      }),
      buildImage(imageSources.trainers, {
        alt: 'Training instructor administration',
        caption: 'Instructors',
        width: 1534,
        height: 666,
      }),
      buildImage(imageSources.companies, {
        alt: 'Participating company administration',
        caption: 'Companies',
        width: 1511,
        height: 740,
      }),
      buildImage(imageSources.legalRepresentative, {
        alt: 'Company legal representative administration',
        caption: 'Legal representative',
        width: 1533,
        height: 732,
      }),
    ],
    privacyTitle: 'Fictional data notice',
    privacyNote:
      'The data shown in this portfolio is fictional and does not correspond to real client information. The images are included for demonstration purposes only and do not contain sensitive data.',
  },
}
