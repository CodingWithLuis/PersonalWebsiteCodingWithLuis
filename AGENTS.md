# AGENTS.md

Guía para agentes de IA que trabajen en este repositorio: una **página personal (portafolio)** hecha con Vue 3 y **Tailwind CSS v4**. Léela antes de hacer cambios.

## Resumen del proyecto

Sitio personal con secciones de presentación, habilidades (skills), proyectos, experiencia y contacto. Debe verse bien en móvil, tablet y escritorio, ser rápido, accesible y fácil de mantener.

- **Framework:** Vue 3 (Composition API, `<script setup>`)
- **Lenguaje:** TypeScript (modo estricto)
- **Build:** Vite
- **Estilos:** **Tailwind CSS v4** con el plugin `@tailwindcss/vite` (configuración en CSS con `@theme`, sin `tailwind.config.js`)
- **Routing:** Vue Router 5 (sitio multipágina con una ruta por sección)
- **Estado:** Pinia (solo si hace falta, por ejemplo tema claro/oscuro e idioma)
- **Iconos:** `lucide-vue-next`, `simple-icons` para logos de tecnología, o SVG inline
- **Pruebas:** Vitest + Vue Test Utils
- **Calidad:** ESLint + Prettier
- **Gestor de paquetes:** pnpm

> Si `package.json` contradice este archivo, manda `package.json`.

## Skills de agente

Los agentes deben **cargar la skill correspondiente antes de escribir código** de su área y seguir sus instrucciones. Orden de prioridad si hay conflicto:

1. Este archivo (colores, diseño, contenido y convenciones del portafolio)
2. Las skills de Vue y Tailwind
3. Preferencias generales del agente

### Instalación

```bash
# Vue: todas las skills del repositorio vuejs-ai/skills
npx skills add vuejs-ai/skills

# Vue: solo las necesarias para este proyecto
npx skills add https://github.com/vuejs-ai/skills --skill vue-best-practices
npx skills add https://github.com/vuejs-ai/skills --skill vue-router-best-practices
npx skills add https://github.com/vuejs-ai/skills --skill vue-pinia-best-practices
npx skills add https://github.com/vuejs-ai/skills --skill vue-testing-best-practices
npx skills add https://github.com/vuejs-ai/skills --skill create-adaptable-composable
npx skills add https://github.com/vuejs-ai/skills --skill vueuse-best-practices
npx skills add https://github.com/vuejs-ai/skills --skill vue-debug-guides

# Tailwind CSS v4
npx -y skills add paulrberg/agent-skills --skill tailwind-css -y
npx skills add asyrafhussin/agent-skills --skill tailwind-best-practices
```

### Cuándo usar cada skill

| Skill | Usarla cuando... |
|---|---|
| `vue-best-practices` | **Siempre** que se cree o modifique código Vue. Es la base y define Composition API + `<script setup lang="ts">` como estándar. |
| `tailwind-css` (paulrberg) | **Siempre** que se agreguen, corrijan o configuren clases o estilos con Tailwind v4. Respeta los tokens y convenciones del repositorio y exige validar el resultado renderizado en distintos anchos. |
| `tailwind-best-practices` (asyrafhussin) | Al definir patrones mobile-first, modo oscuro o al resolver dudas de migración v3 → v4. |
| `vue-router-best-practices` | Se agreguen o cambien rutas, guards, navegación o lazy loading (solo si hay varias páginas). |
| `vue-pinia-best-practices` | Se cree o modifique un store de Pinia (por ejemplo, tema o idioma). |
| `vue-testing-best-practices` | Se escriban o corrijan pruebas con Vitest y Vue Test Utils. |
| `create-adaptable-composable` | Se cree un composable reutilizable (`useTheme`, `useReducedMotion`). |
| `vueuse-best-practices` | Se use VueUse (`useColorMode`, `useMediaQuery`, `useIntersectionObserver`, etc.) en lugar de reinventar utilidades. |
| `vue-debug-guides` | Haya errores, advertencias de Vue, problemas de reactividad, hidratación o comportamiento inesperado. |

### Skills que NO aplican

- `vue-options-api-best-practices`: usamos Composition API.
- `vue-jsx-best-practices`: usamos SFC con plantillas, no JSX.
- `pinia-best-practices`: se usa `vue-pinia-best-practices` para evitar instrucciones duplicadas.
- Skills de Tailwind v3 o de otros frameworks (Rails, React, shadcn/ui para React): no aplican a este proyecto.

### Flujo de trabajo del agente

1. Identificar el tipo de tarea (componente, estilos, ruta, store, composable, prueba, depuración).
2. Cargar `vue-best-practices`, `tailwind-css` y la skill específica de la tarea.
3. Revisar los tokens de color y las reglas responsivas de este archivo.
4. Implementar siguiendo las skills y este documento.
5. Ejecutar lint, type-check, pruebas y build, y revisar el resultado en el navegador en 360, 768, 1024 y 1440 px, en tema claro y oscuro.

## Comandos

```bash
pnpm install       # instalar dependencias
pnpm dev           # servidor de desarrollo
pnpm build         # type-check + build de producción
pnpm preview       # previsualizar el build
pnpm test          # pruebas con Vitest
pnpm lint          # ESLint
pnpm format        # Prettier
pnpm type-check    # vue-tsc --noEmit
```

Antes de terminar una tarea ejecutar: `pnpm lint && pnpm type-check && pnpm test && pnpm build`

## Estructura

```
src/
├── assets/
│   ├── main.css            # @import "tailwindcss", tokens (@theme), tema oscuro, estilos base
│   └── images/             # imágenes optimizadas (webp/avif)
├── components/
│   ├── base/               # BaseButton, BaseCard, BaseBadge, BaseSection
│   ├── layout/             # TheHeader, TheFooter, TheNav
│   └── sections/           # HeroSection, TeachingSection, SkillsSection, ProjectsSection, ContactSection
├── composables/            # useTheme, useReducedMotion
├── data/                   # contenido tipado: teaching.ts, skills.ts, projects.ts, experience.ts
├── router/                 # rutas, scroll y metadatos por página
├── views/                  # Home, About, Skills, Projects, YouTube, Courses, Contact, 404
├── types/                  # tipos compartidos (Skill, Project, ...)
├── App.vue
└── main.ts
public/                     # favicon, og-image, robots.txt
```

**Regla clave:** el contenido (textos, skills, proyectos) vive en `src/data/` como datos tipados, no incrustado en los componentes. Así se actualiza sin tocar el diseño.

## Configuración de Tailwind CSS v4

```bash
pnpm add tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

```ts
// main.ts
import './assets/main.css'
```

Reglas de configuración:

- Tailwind v4 se configura **en CSS** (`@theme`). No crear `tailwind.config.js` ni usar PostCSS salvo que el proyecto ya lo requiera.
- No cambiar la versión, la integración ni agregar plugins (`tailwind-variants`, `tw-animate-css`, `@tailwindcss/typography`) sin que se pida y haya una necesidad real.
- No usar `tailwindcss-animate` (es de v3).

## Sección de Skills (habilidades del portafolio)

Las habilidades que se muestran en la página se definen como datos y se renderizan con un componente reutilizable.

```ts
// src/types/skill.ts
export type SkillCategory = 'frontend' | 'backend' | 'tools' | 'soft'
export type SkillIcon = 'vue' | 'typescript' | 'tailwind' | 'node' | 'soft-skill'

export interface Skill {
  name: string
  category: SkillCategory
  icon: SkillIcon
}
```

```ts
// src/data/skills.ts
import type { Skill } from '@/types/skill'

export const skills: Skill[] = [
  { name: 'Vue 3', category: 'frontend', icon: 'vue' },
  { name: 'TypeScript', category: 'frontend', icon: 'typescript' },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'tailwind' },
  { name: 'Node.js', category: 'backend', icon: 'node' },
  { name: 'Enseñanza', category: 'soft', icon: 'teaching' },
]
```

Requisitos de la sección:

- Agrupar por categoría y permitir filtrar (tabs o chips accesibles con teclado).
- Mostrar el logo de la tecnología con `simple-icons` o un icono temático de `lucide-vue-next` para habilidades blandas.
- No mostrar niveles, porcentajes ni barras de progreso.
- Animar solo con `motion-safe:` para respetar `prefers-reduced-motion`.
- Usar `v-for` con `:key` único (el nombre de la skill).

## Colores y diseño visual con Tailwind

Los colores se definen **una sola vez** como tokens semánticos en `src/assets/main.css` y se consumen con utilidades (`bg-background`, `text-foreground`, `bg-primary`, `border-border`). **Nunca** usar colores crudos (`bg-blue-500`, `text-[#42b883]`) ni hexadecimales dentro de componentes.

### `src/assets/main.css`

```css
@import 'tailwindcss';

/* Modo oscuro controlado por el atributo data-theme en <html> */
@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *));

/* 1) Variables semánticas (tema claro) */
:root {
  --background: #f4fbfc;
  --foreground: #003540;
  --card: #ffffff;
  --muted: #e4f4f7;
  --muted-foreground: #486b74;
  --border: #cfe8ee;

  --primary: #006a80;            /* azul petróleo de marca */
  --primary-hover: #00546a;
  --primary-foreground: #ffffff;

  --secondary: #003540;          /* azul profundo */
  --secondary-foreground: #ffffff;

  --accent: #00d3ff;             /* cian brillante para detalles */
  --accent-foreground: #003540;

  --success: #15803d;
  --warning: #b45309;
  --danger: #dc2626;
  --ring: #009fbf;               /* color del foco */
}

/* Tema oscuro: por preferencia del sistema (si no se eligió tema) */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    --background: #001a21;
    --foreground: #e6f7fb;
    --card: #002731;
    --muted: #00303c;
    --muted-foreground: #9fc7d1;
    --border: #0c4452;
    --primary: #00bee6;
    --primary-hover: #00d3ff;
    --primary-foreground: #00212a;
    --secondary: #009fbf;
    --secondary-foreground: #001a21;
    --accent: #00d3ff;
    --accent-foreground: #003540;
    --success: #4ade80;
    --warning: #fbbf24;
    --danger: #f87171;
    --ring: #00d3ff;
  }
}

/* Tema oscuro: selección manual */
:root[data-theme='dark'] {
  --background: #001a21;
  --foreground: #e6f7fb;
  --card: #002731;
  --muted: #00303c;
  --muted-foreground: #9fc7d1;
  --border: #0c4452;
  --primary: #00bee6;
  --primary-hover: #00d3ff;
  --primary-foreground: #00212a;
  --secondary: #009fbf;
  --secondary-foreground: #001a21;
  --accent: #00d3ff;
  --accent-foreground: #003540;
  --success: #4ade80;
  --warning: #fbbf24;
  --danger: #f87171;
  --ring: #00d3ff;
}

/* 2) Mapear las variables a utilidades de Tailwind */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-primary: var(--primary);
  --color-primary-hover: var(--primary-hover);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-danger: var(--danger);
  --color-ring: var(--ring);
}

/* 3) Tipografía y otros tokens de diseño */
@theme {
  --font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  --radius-card: 0.75rem;
}

/* 4) Estilos base */
@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
  }
  :focus-visible {
    @apply outline-2 outline-offset-2 outline-ring;
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
}
```

> Como las variables cambian con el tema, `bg-background` y `text-foreground` se adaptan solos: casi nunca se necesita el prefijo `dark:`. Usarlo solo para excepciones puntuales.

### Reglas de color

- **Solo tokens semánticos** (`bg-primary`, `text-muted-foreground`). Si falta un color, agregar el token en `main.css`, no un valor suelto en el componente.
- **Contraste:** mínimo 4.5:1 para texto normal y 3:1 para texto grande y elementos de interfaz (WCAG AA). Verificar cada combinación nueva (`primary` con `primary-foreground`, texto sobre `card`, etc.).
- No transmitir información solo con color (agregar texto, icono o patrón).
- Soportar tema claro y oscuro desde el inicio. El tema elegido se guarda en `localStorage` y se aplica con `data-theme` en `<html>`; por defecto se respeta `prefers-color-scheme`.
- El color de marca se usa con moderación: botones principales, enlaces y detalles. El resto usa superficies neutras.
- El foco visible usa `ring`; nunca quitar el `outline` sin reemplazarlo.

## Diseño responsivo con Tailwind

Enfoque **mobile-first**: las clases sin prefijo son para móvil y se amplían con `sm:`, `md:`, `lg:`, `xl:`.

| Prefijo | Ancho mínimo | Uso típico |
|---|---|---|
| (sin prefijo) | 0 | Móvil |
| `sm:` | 640 px | Móvil grande / tablet pequeña |
| `md:` | 768 px | Tablet |
| `lg:` | 1024 px | Escritorio |
| `xl:` | 1280 px | Escritorio amplio |

Reglas:

- Incluir `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Escribir primero las clases base (móvil) y luego los overrides (`md:grid-cols-2 lg:grid-cols-3`). No usar `max-*:` salvo casos justificados.
- Contenedor estándar: `mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8`.
- Layouts con Grid y Flexbox: `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`, o `grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]` para tarjetas.
- Tipografía escalonada: `text-3xl sm:text-4xl lg:text-5xl` para títulos; `text-base` para el cuerpo.
- Imágenes: `max-w-full h-auto`, con `loading="lazy"`, atributos `width`/`height` y `srcset`/`<picture>` con formatos modernos.
- Objetivos táctiles de al menos 44×44 px (`min-h-11 min-w-11`).
- Navegación móvil con menú hamburguesa accesible (botón con `aria-expanded` y `aria-controls`, cierre con `Esc`).
- Nada debe provocar scroll horizontal. Probar en 360, 768, 1024 y 1440 px.
- Animaciones con `motion-safe:` y alternativas con `motion-reduce:`.

## Convenciones de Vue

- Usar `<script setup lang="ts">` en todos los componentes. Nada de Options API ni mixins.
- Orden del SFC: `<script setup>`, `<template>`, y `<style scoped>` solo si es realmente necesario (la mayoría de los estilos van como clases de Tailwind).
- Componentes en PascalCase (`SkillCard.vue`); base con prefijo `Base`; únicos con prefijo `The`.
- Props tipadas con `defineProps<{...}>()` y eventos con `defineEmits<{...}>()`.
- Usar `computed()` para valores derivados; no duplicarlos en `ref`.
- Lógica reutilizable en composables `useXxx.ts`.
- Limpiar listeners y observers en `onUnmounted`.
- Importar con el alias `@/`; usar `import type` para tipos.
- No usar `any`; evitar `!` y `@ts-ignore` sin justificación.

### Reglas de clases Tailwind en Vue

- **Clases estáticas y completas.** Tailwind solo detecta nombres de clase escritos completos. Nunca construirlas con interpolación.

```vue
<!-- Mal: Tailwind no detecta la clase -->
<div :class="`bg-${color}`" />

<!-- Bien -->
<div :class="isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'" />
```

- Evitar valores arbitrarios (`w-[437px]`, `text-[#123456]`) cuando exista un token o una utilidad equivalente.
- Evitar `@apply` fuera de `@layer base`. Para reutilizar estilos, **extraer un componente Vue** (`BaseButton.vue`), no una clase CSS.
- Ordenar las clases de forma consistente (diseño → tamaño/espaciado → tipografía → color → estados). Si el repositorio ya usa `prettier-plugin-tailwindcss`, dejar que ordene automáticamente.
- Estados con variantes: `hover:`, `focus-visible:`, `disabled:`, `aria-expanded:`, `data-[state=open]:`.
- Reutilizar la misma escala de espaciado (`p-4`, `gap-6`, `py-16`); no mezclar valores arbitrarios.

```vue
<script setup lang="ts">
import SkillIcon from '@/components/skills/SkillIcon.vue'
import type { Skill } from '@/types/skill'

defineProps<{ skill: Skill }>()
</script>

<template>
  <li
    class="group relative overflow-hidden rounded-2xl border border-border bg-card p-5
           motion-safe:transition motion-safe:duration-200 hover:-translate-y-1 hover:shadow-lg"
  >
    <span
      aria-hidden="true"
      class="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20"
    >
      <SkillIcon :icon="skill.icon" :size="30" />
    </span>
    <h3 class="mt-4 text-lg font-bold text-foreground">{{ skill.name }}</h3>
  </li>
</template>
```

## Buenas prácticas

### Accesibilidad

- HTML semántico: `<header>`, `<nav>`, `<main>`, `<section>` con encabezado, `<footer>`.
- Un solo `<h1>` por página y jerarquía de encabezados ordenada.
- Enlace "Saltar al contenido" al inicio de la página (`sr-only focus:not-sr-only`).
- Todo es operable con teclado, con foco visible y orden lógico.
- Imágenes con `alt` descriptivo (o `alt=""` si son decorativas).
- Formularios con `<label>` asociado, mensajes de error claros y `aria-live` para el estado de envío.
- Definir `lang="es"` en `<html>` (o el idioma del sitio).

### Rendimiento

- Objetivo Lighthouse: 90+ en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
- Cargar de forma diferida (`defineAsyncComponent`, rutas con `import()`) lo que no está en el primer viewport.
- Optimizar imágenes (webp/avif) y fuentes con `font-display: swap`.
- Evitar dependencias pesadas; revisar el tamaño del bundle antes de agregar una librería.
- Animar solo `transform` y `opacity`.

### SEO y metadatos

- `<title>` y `<meta name="description">` únicos y descriptivos.
- Etiquetas Open Graph y Twitter Card, con imagen en `public/og-image.png`.
- `robots.txt`, favicon y `theme-color`.
- Si se requiere buen SEO con contenido dinámico, considerar prerenderizado o SSG (por ejemplo, `vite-ssg`).

### Seguridad

- No usar `v-html` con contenido no confiable.
- No subir secretos ni archivos `.env`. Las variables `VITE_*` son públicas.
- El formulario de contacto debe validarse en cliente y servidor, y usar un servicio externo (Formspree, EmailJS, etc.) o una función serverless; nunca exponer credenciales en el frontend.
- Agregar `rel="noopener noreferrer"` a enlaces externos con `target="_blank"`.

### Animaciones

- Sutiles y con propósito (entrada de secciones, hover en tarjetas).
- Duraciones de 150–300 ms (`duration-200`) con `ease-out`.
- Siempre con `motion-safe:` o alternativa `motion-reduce:`.

## Pruebas

- Probar componentes clave (`SkillsSection`, formulario de contacto, alternador de tema) con Vitest y Vue Test Utils.
- Probar comportamiento visible para el usuario, no clases de Tailwind ni detalles internos.
- Probar composables (`useTheme`) de forma aislada, simulando `localStorage` y `matchMedia`.

## Git

- Ramas: `feat/...`, `fix/...`, `chore/...`.
- Commits con **Conventional Commits** (`feat: agregar sección de skills`).
- PRs pequeños y enfocados.

## Reglas para agentes

**Hacer:**

- Cargar `vue-best-practices`, `tailwind-css` y la skill específica de la tarea antes de escribir código.
- Leer el código existente y seguir sus patrones antes de crear otros nuevos.
- Usar solo los tokens definidos en `main.css`; si falta uno, agregarlo ahí.
- Escribir las clases de Tailwind completas y estáticas, mobile-first.
- Mantener el contenido en `src/data/`.
- Reutilizar componentes base antes de crear nuevos.
- Verificar el resultado renderizado en ancho móvil y de escritorio, en tema claro y oscuro.
- Ejecutar lint, type-check, pruebas y build antes de dar la tarea por terminada.

**No hacer:**

- No agregar librerías de UI o CSS (Bootstrap, Vuetify, etc.) ni plugins de Tailwind sin que se pida.
- No escribir colores, tamaños o espaciados fijos ni valores arbitrarios fuera de los tokens.
- No crear `tailwind.config.js`; la configuración va en CSS.
- No usar `@apply` en componentes ni `!important`.
- No construir nombres de clase dinámicamente (`bg-${x}`).
- No usar Options API, mixins ni Vuex.
- No desactivar reglas de ESLint ni de TypeScript para esquivar errores.
- No dejar `console.log`, código comentado ni imágenes sin optimizar.
- No modificar la configuración de build (`vite.config.ts`, `tsconfig*.json`) sin necesidad.

## Definición de terminado

- [ ] Se ve y funciona bien en 360, 768, 1024 y 1440 px, sin scroll horizontal
- [ ] Funciona en tema claro y oscuro con contraste suficiente
- [ ] Solo usa tokens semánticos de color; sin colores crudos ni valores arbitrarios
- [ ] Navegable por completo con teclado y con foco visible
- [ ] Respeta `prefers-reduced-motion`
- [ ] Sin errores ni advertencias en consola
- [ ] `pnpm lint`, `pnpm type-check`, `pnpm test` y `pnpm build` pasan
- [ ] Lighthouse 90+ en las cuatro categorías
