import type { Locale } from '@/i18n/types'
import type { CryptoProjectDetails, CryptoProjectImage } from '@/types/cryptoProject'

import approvedUsers from '@/assets/images/projects/crypto/approved_users.jpg'
import bitcoinPending from '@/assets/images/projects/crypto/bitcoin_pending_purchase.jpg'
import employeeLiquidations from '@/assets/images/projects/crypto/employee_liquidations.jpg'
import employeePosition from '@/assets/images/projects/crypto/employee_position.jpg'
import employees from '@/assets/images/projects/crypto/employees.jpg'
import modules from '@/assets/images/projects/crypto/modules.jpg'
import purchaseHistory from '@/assets/images/projects/crypto/purchase_history.jpg'
import suspendedUsers from '@/assets/images/projects/crypto/suspended_users.jpg'

interface ImageContent {
  alt: string
  caption: string
  width: number
  height: number
}

function buildImage(src: string, content: ImageContent): CryptoProjectImage {
  return { src, ...content }
}

const imageSources = {
  modules,
  employeePosition,
  employees,
  employeeLiquidations,
  approvedUsers,
  suspendedUsers,
  bitcoinPending,
  purchaseHistory,
}

export const cryptoProject: Record<Locale, CryptoProjectDetails> = {
  es: {
    title: 'Sistema de gestión de personal y criptomonedas',
    subtitle: 'Proyecto para cliente',
    description:
      'Plataforma administrativa para gestionar empleados, clientes y el registro de compras de criptomonedas. Centraliza la aprobación y suspensión de usuarios, el control de cargos y liquidaciones, y el seguimiento de órdenes de compra con trazabilidad por cliente, estado y fecha.',
    backLabel: 'Volver a proyectos',
    stack: ['Laravel', 'JavaScript', 'Bootstrap', 'Proyecto para cliente'],
    facts: [
      { label: 'Año', value: '2021' },
      { label: 'Tipo', value: 'Proyecto para cliente' },
      { label: 'Alcance', value: 'Desarrollo fullstack' },
      { label: 'Enfoque', value: 'Administración y operaciones' },
    ],
    modulesTitle: 'Módulos principales',
    modulesDescription:
      'El sistema se organiza en módulos que agrupan la operación diaria. Cada módulo cuenta con búsqueda, filtros y exportación de registros a CSV, Excel y PDF.',
    modules: [
      {
        title: 'Administración y seguridad',
        description:
          'Control de acceso basado en módulos, roles y permisos para que cada usuario vea únicamente lo que necesita.',
        items: ['Usuarios', 'Roles', 'Permisos', 'Módulos', 'Perfil'],
      },
      {
        title: 'Gestión de empleados',
        description:
          'Administración del personal y su información laboral, incluyendo los cargos disponibles y las liquidaciones.',
        items: ['Cargos de empleados', 'Empleados', 'Liquidaciones'],
      },
      {
        title: 'Clientes y estados de usuario',
        description:
          'Registro de clientes con flujos de aprobación y suspensión, incluyendo el motivo y la fecha de suspensión.',
        items: ['Clientes', 'Usuarios aprobados', 'Usuarios suspendidos', 'Estado de los usuarios'],
      },
      {
        title: 'Criptomonedas y compras',
        description:
          'Seguimiento de compras y transferencias, órdenes de Bitcoin y Tether pendientes e historial con filtros por cliente, tipo de transacción, estado y rango de fechas.',
        items: [
          'Criptomonedas',
          'Compras y transferencias',
          'Órdenes de Bitcoin y Tether pendientes',
          'Historial de compras',
        ],
      },
    ],
    galleryTitle: 'Capturas del sistema',
    galleryDescription:
      'Vistas de los módulos más representativos: administración de módulos, empleados, usuarios y compras de criptomonedas.',
    images: [
      buildImage(imageSources.modules, {
        alt: 'Administración de módulos y permisos del sistema',
        caption: 'Administración de módulos',
        width: 1630,
        height: 864,
      }),
      buildImage(imageSources.employeePosition, {
        alt: 'Administración de los cargos de empleados',
        caption: 'Cargos de empleados',
        width: 1636,
        height: 650,
      }),
      buildImage(imageSources.employees, {
        alt: 'Listado y administración de empleados',
        caption: 'Administración de empleados',
        width: 1645,
        height: 336,
      }),
      buildImage(imageSources.employeeLiquidations, {
        alt: 'Módulo de liquidaciones de empleados',
        caption: 'Liquidaciones',
        width: 1652,
        height: 333,
      }),
      buildImage(imageSources.approvedUsers, {
        alt: 'Listado de usuarios aprobados y quién los aprobó',
        caption: 'Usuarios aprobados',
        width: 1614,
        height: 340,
      }),
      buildImage(imageSources.suspendedUsers, {
        alt: 'Listado de usuarios suspendidos con motivo y fecha',
        caption: 'Usuarios suspendidos',
        width: 1643,
        height: 337,
      }),
      buildImage(imageSources.bitcoinPending, {
        alt: 'Órdenes de compra de Bitcoin pendientes',
        caption: 'Órdenes de Bitcoin pendientes',
        width: 1646,
        height: 338,
      }),
      buildImage(imageSources.purchaseHistory, {
        alt: 'Historial de compras con filtros por cliente, transacción, estado y fechas',
        caption: 'Historial de compras',
        width: 1647,
        height: 475,
      }),
    ],
    privacyTitle: 'Aviso de privacidad',
    privacyNote:
      'Por motivos de privacidad con el cliente, las imágenes no poseen datos reales. Las tablas y formularios se muestran vacíos o sin información sensible.',
  },
  en: {
    title: 'Staff and cryptocurrency management system',
    subtitle: 'Client project',
    description:
      'Administrative platform to manage employees, clients and cryptocurrency purchase records. It centralizes user approval and suspension, position and settlement management, and purchase order tracking with traceability by client, status and date.',
    backLabel: 'Back to projects',
    stack: ['Laravel', 'JavaScript', 'Bootstrap', 'Client project'],
    facts: [
      { label: 'Year', value: '2021' },
      { label: 'Type', value: 'Client project' },
      { label: 'Scope', value: 'Fullstack development' },
      { label: 'Focus', value: 'Administration and operations' },
    ],
    modulesTitle: 'Main modules',
    modulesDescription:
      'The system is organized into modules that group daily operations. Each module includes search, filters and record export to CSV, Excel and PDF.',
    modules: [
      {
        title: 'Administration and security',
        description:
          'Access control based on modules, roles and permissions so each user only sees what they need.',
        items: ['Users', 'Roles', 'Permissions', 'Modules', 'Profile'],
      },
      {
        title: 'Employee management',
        description:
          'Staff administration and employment information, including available positions and settlements.',
        items: ['Employee positions', 'Employees', 'Settlements'],
      },
      {
        title: 'Clients and user status',
        description:
          'Client records with approval and suspension flows, including the suspension reason and date.',
        items: ['Clients', 'Approved users', 'Suspended users', 'User status'],
      },
      {
        title: 'Cryptocurrencies and purchases',
        description:
          'Purchase and transfer tracking, pending Bitcoin and Tether orders and history with filters by client, transaction type, status and date range.',
        items: [
          'Cryptocurrencies',
          'Purchases and transfers',
          'Pending Bitcoin and Tether orders',
          'Purchase history',
        ],
      },
    ],
    galleryTitle: 'System screenshots',
    galleryDescription:
      'Views of the most representative modules: module administration, employees, users and cryptocurrency purchases.',
    images: [
      buildImage(imageSources.modules, {
        alt: 'System module and permission administration',
        caption: 'Module administration',
        width: 1630,
        height: 864,
      }),
      buildImage(imageSources.employeePosition, {
        alt: 'Employee position administration',
        caption: 'Employee positions',
        width: 1636,
        height: 650,
      }),
      buildImage(imageSources.employees, {
        alt: 'Employee list and administration',
        caption: 'Employee administration',
        width: 1645,
        height: 336,
      }),
      buildImage(imageSources.employeeLiquidations, {
        alt: 'Employee settlements module',
        caption: 'Settlements',
        width: 1652,
        height: 333,
      }),
      buildImage(imageSources.approvedUsers, {
        alt: 'Approved users list and who approved them',
        caption: 'Approved users',
        width: 1614,
        height: 340,
      }),
      buildImage(imageSources.suspendedUsers, {
        alt: 'Suspended users list with reason and date',
        caption: 'Suspended users',
        width: 1643,
        height: 337,
      }),
      buildImage(imageSources.bitcoinPending, {
        alt: 'Pending Bitcoin purchase orders',
        caption: 'Pending Bitcoin orders',
        width: 1646,
        height: 338,
      }),
      buildImage(imageSources.purchaseHistory, {
        alt: 'Purchase history with filters by client, transaction, status and dates',
        caption: 'Purchase history',
        width: 1647,
        height: 475,
      }),
    ],
    privacyTitle: 'Privacy notice',
    privacyNote:
      'For client privacy reasons, the images do not contain real data. Tables and forms are shown empty or without sensitive information.',
  },
}
