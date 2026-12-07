# Portafolio personal

Sitio personal multipágina construido con **Vue 3**, **TypeScript**, **Vite** y **Tailwind CSS v4**. Incluye una portada y páginas independientes de sobre mí y experiencia, docencia universitaria, habilidades, proyectos, canal de YouTube, cursos y contacto.

## Stack

- Vue 3 (Composition API, `<script setup lang="ts">`)
- TypeScript en modo estricto
- Vite + `@tailwindcss/vite`
- Tailwind CSS v4 configurado en CSS (`@theme`, sin `tailwind.config.js`)
- Vue Router 5 para las páginas independientes
- Iconos con `lucide-vue-next` y logos de tecnologías con `simple-icons`
- Pruebas con Vitest + Vue Test Utils

## Comandos

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm test
pnpm lint
pnpm format
pnpm type-check
```

## Estructura

```
src/
├── assets/main.css        # Tailwind, tokens de color y tema claro/oscuro
├── components/
│   ├── base/              # BaseButton, BaseCard, BaseBadge, BaseSection
│   ├── layout/            # TheHeader, TheNav, TheFooter
│   ├── sections/          # Hero, About, Skills, Projects, YouTube, Courses, Contact
│   └── skills/            # SkillIcon con los logos de cada tecnología
├── composables/           # useTheme, useReducedMotion
├── data/                  # Contenido editable (perfil, docencia, skills, proyectos, cursos, YouTube)
├── router/                # Rutas y metadatos de cada página
├── views/                 # Páginas: Home, About, Skills, Projects, YouTube, Courses, Contact, 404
└── types/                 # Tipos compartidos
```

## Rutas

- `/`: portada con el hero y llamadas a la acción.
- `/sobre-mi`, `/docencia`, `/habilidades`, `/proyectos`, `/youtube`, `/cursos` y `/contacto`: páginas independientes.
- Cualquier ruta desconocida muestra una página 404.

Al desplegar en un hosting estático, configura el fallback de todas las rutas hacia `index.html` para que el router funcione al recargar.

## Personalización

Todo el contenido vive en `src/data/`:

- `site.ts`: nombre, rol, biografía, contacto, redes y navegación.
- `experience.ts`: trayectoria profesional.
- `teaching.ts`: experiencia docente universitaria y materias impartidas.
- `skills.ts`: habilidades, categoría e icono de cada tecnología.
- `projects.ts`: proyectos y enlaces.
- `youtube.ts`: información del canal y últimos videos.
- `courses.ts`: cursos publicados en YouTube.

Los colores se definen una sola vez como tokens semánticos en `src/assets/main.css` y se consumen con utilidades como `bg-primary`, `text-foreground` o `border-border`. El tema se guarda en `localStorage` y respeta `prefers-color-scheme` por defecto.

## SEO

- `profile.url` en `src/data/site.ts` define el dominio canónico. Cámbialo si el sitio se despliega en otro dominio.
- Cada ruta actualiza `title`, `description`, `canonical`, Open Graph, Twitter Card y `robots`.
- `index.html` incluye datos estructurados JSON-LD (`Person` y `WebSite`), metadatos sociales y la descripción principal.
- `public/robots.txt`, `public/sitemap.xml` y las URLs absolutas de `index.html` apuntan a `https://codingwithluis.dev`; actualízalos junto con el dominio real.
- La página 404 se marca como `noindex, nofollow`.
