import type { Locale } from '@/i18n/types'
import type { ProjectDetails, ProjectDetailsImage } from '@/types/projectDetails'

import addresses from '@/assets/images/projects/livewireDatatables/addresses.jpg'
import cities from '@/assets/images/projects/livewireDatatables/cities.jpg'
import contacts from '@/assets/images/projects/livewireDatatables/contacts.jpg'
import facilities from '@/assets/images/projects/livewireDatatables/facilities.jpg'
import idns from '@/assets/images/projects/livewireDatatables/idns.jpg'
import modules from '@/assets/images/projects/livewireDatatables/modules.jpg'
import states from '@/assets/images/projects/livewireDatatables/states.jpg'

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
  modules,
  contacts,
  facilities,
  idns,
  addresses,
  cities,
  states,
}

export const healthDirectoryProject: Record<Locale, ProjectDetails> = {
  es: {
    title: 'Sistema de directorio de proveedores de salud',
    subtitle: 'Proyecto para cliente en Estados Unidos',
    description:
      'Sistema desarrollado para un cliente en Estados Unidos con Laravel, Livewire, Alpine.js y datatables. Permite administrar un directorio de proveedores de salud: contactos con su NPI, instalaciones, redes de proveedores (IDN), direcciones, estados y ciudades. Cada módulo incluye búsqueda, filtros, selección múltiple y exportación de registros a CSV y XLSX.',
    backLabel: 'Volver a proyectos',
    stack: ['Laravel', 'Livewire', 'Alpine.js', 'Datatables', 'Proyecto para cliente'],
    facts: [
      { label: 'Año', value: '2025' },
      { label: 'Cliente', value: 'Cliente en Estados Unidos' },
      { label: 'Alcance', value: 'Desarrollo fullstack' },
      { label: 'Enfoque', value: 'Directorio y gestión de proveedores' },
    ],
    modulesTitle: 'Módulos principales',
    modulesDescription:
      'El sistema se organiza en módulos que agrupan la administración del directorio de proveedores. Cada módulo cuenta con búsqueda, filtros, selección múltiple y exportación de registros a CSV y XLSX.',
    modules: [
      {
        title: 'Administración y seguridad',
        description:
          'Control de acceso basado en módulos, roles y permisos para que cada usuario vea únicamente lo que necesita.',
        items: ['Módulos', 'Usuarios', 'Roles', 'Permisos', 'Perfil'],
      },
      {
        title: 'Proveedores y contactos',
        description:
          'Administración de los contactos del directorio con su NPI, nombres alternativos (AKA y FKA), grupo primario y perfil de LinkedIn.',
        items: ['Contactos', 'NPI', 'AKA', 'FKA', 'Grupo primario', 'LinkedIn'],
      },
      {
        title: 'Instalaciones y redes',
        description:
          'Registro de instalaciones con su tipo, NPI, red de proveedores (IDN), grupo primario y direcciones asociadas.',
        items: ['Instalaciones', 'Tipo de instalación', 'IDN', 'Grupo primario', 'Direcciones'],
      },
      {
        title: 'Ubicaciones',
        description:
          'Catálogo de estados y ciudades de Estados Unidos con su condado y código postal para asociarlos a contactos e instalaciones.',
        items: ['Estados', 'Ciudades', 'Condados', 'Códigos postales', 'Direcciones'],
      },
    ],
    galleryTitle: 'Capturas del sistema',
    galleryDescription:
      'Vistas de los módulos más representativos: administración, contactos, instalaciones, redes de proveedores y ubicaciones.',
    images: [
      buildImage(imageSources.modules, {
        alt: 'Administración de módulos y permisos del sistema',
        caption: 'Administración de módulos',
        width: 1617,
        height: 732,
      }),
      buildImage(imageSources.contacts, {
        alt: 'Listado de contactos con NPI, direcciones y datos de contacto',
        caption: 'Contactos',
        width: 1603,
        height: 362,
      }),
      buildImage(imageSources.facilities, {
        alt: 'Listado de instalaciones con NPI, IDN y direcciones',
        caption: 'Instalaciones',
        width: 1593,
        height: 393,
      }),
      buildImage(imageSources.idns, {
        alt: 'Listado de redes de proveedores (IDN) con direcciones y datos de contacto',
        caption: 'Redes de proveedores (IDN)',
        width: 1628,
        height: 404,
      }),
      buildImage(imageSources.addresses, {
        alt: 'Listado de direcciones de contactos e instalaciones',
        caption: 'Direcciones',
        width: 1614,
        height: 394,
      }),
      buildImage(imageSources.cities, {
        alt: 'Listado de ciudades con su estado y condado',
        caption: 'Ciudades',
        width: 1592,
        height: 519,
      }),
      buildImage(imageSources.states, {
        alt: 'Listado de estados de Estados Unidos con su código',
        caption: 'Estados',
        width: 1581,
        height: 449,
      }),
    ],
    privacyTitle: 'Aviso de privacidad',
    privacyNote:
      'Por motivos de privacidad con el cliente en Estados Unidos, las imágenes no contienen datos reales. Los listados y formularios se muestran vacíos o sin información sensible.',
  },
  en: {
    title: 'Healthcare provider directory system',
    subtitle: 'Client project in the United States',
    description:
      'System built for a client in the United States with Laravel, Livewire, Alpine.js and datatables. It manages a healthcare provider directory: contacts with their NPI, facilities, provider networks (IDN), addresses, states and cities. Each module includes search, filters, multi-select and record export to CSV and XLSX.',
    backLabel: 'Back to projects',
    stack: ['Laravel', 'Livewire', 'Alpine.js', 'Datatables', 'Client project'],
    facts: [
      { label: 'Year', value: '2025' },
      { label: 'Client', value: 'Client in the United States' },
      { label: 'Scope', value: 'Fullstack development' },
      { label: 'Focus', value: 'Provider directory and management' },
    ],
    modulesTitle: 'Main modules',
    modulesDescription:
      'The system is organized into modules that group healthcare provider directory management. Each module includes search, filters, multi-select and record export to CSV and XLSX.',
    modules: [
      {
        title: 'Administration and security',
        description:
          'Access control based on modules, roles and permissions so each user only sees what they need.',
        items: ['Modules', 'Users', 'Roles', 'Permissions', 'Profile'],
      },
      {
        title: 'Providers and contacts',
        description:
          'Administration of directory contacts with their NPI, alternate names (AKA and FKA), primary group and LinkedIn profile.',
        items: ['Contacts', 'NPI', 'AKA', 'FKA', 'Primary group', 'LinkedIn'],
      },
      {
        title: 'Facilities and networks',
        description:
          'Facility records with their type, NPI, provider network (IDN), primary group and associated addresses.',
        items: ['Facilities', 'Facility type', 'IDN', 'Primary group', 'Addresses'],
      },
      {
        title: 'Locations',
        description:
          'Catalog of US states and cities with their county and ZIP code so they can be linked to contacts and facilities.',
        items: ['States', 'Cities', 'Counties', 'ZIP codes', 'Addresses'],
      },
    ],
    galleryTitle: 'System screenshots',
    galleryDescription:
      'Views of the most representative modules: administration, contacts, facilities, provider networks and locations.',
    images: [
      buildImage(imageSources.modules, {
        alt: 'System module and permission administration',
        caption: 'Module administration',
        width: 1617,
        height: 732,
      }),
      buildImage(imageSources.contacts, {
        alt: 'Contact list with NPI, addresses and contact details',
        caption: 'Contacts',
        width: 1603,
        height: 362,
      }),
      buildImage(imageSources.facilities, {
        alt: 'Facility list with NPI, IDN and addresses',
        caption: 'Facilities',
        width: 1593,
        height: 393,
      }),
      buildImage(imageSources.idns, {
        alt: 'Provider network (IDN) list with addresses and contact details',
        caption: 'Provider networks (IDN)',
        width: 1628,
        height: 404,
      }),
      buildImage(imageSources.addresses, {
        alt: 'Address list for contacts and facilities',
        caption: 'Addresses',
        width: 1614,
        height: 394,
      }),
      buildImage(imageSources.cities, {
        alt: 'City list with its state and county',
        caption: 'Cities',
        width: 1592,
        height: 519,
      }),
      buildImage(imageSources.states, {
        alt: 'US state list with its code',
        caption: 'States',
        width: 1581,
        height: 449,
      }),
    ],
    privacyTitle: 'Privacy notice',
    privacyNote:
      'For privacy reasons with the client in the United States, the images do not contain real data. Lists and forms are shown empty or without sensitive information.',
  },
}
