import { describe, it, expect } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import { routes } from '@/router'
import App from '../App.vue'

const sections = [
  {
    path: '/sobre-mi',
    hash: '#sobre-mi',
    heading: 'Experiencia creando productos y enseñando',
  },
  {
    path: '/docencia',
    hash: '#docencia',
    heading: 'Enseñar programación en la universidad',
  },
  {
    path: '/habilidades',
    hash: '#habilidades',
    heading: 'Tecnologías y fortalezas que uso a diario',
  },
  {
    path: '/proyectos',
    hash: '#proyectos',
    heading: 'Proyectos en lo que he trabajado',
  },
  {
    path: '/youtube',
    hash: '#youtube',
    heading: 'Code with Luis, mi canal en español',
  },
  {
    path: '/cursos',
    hash: '#cursos',
    heading: 'Cursos de YouTube y Gumroad',
  },
  {
    path: '/contacto',
    hash: '#contacto',
    heading: '¿Trabajamos juntos?',
  },
]

async function mountAt(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, { global: { plugins: [router] } })
  await flushPromises()

  return { wrapper, router }
}

describe('rutas del portafolio', () => {
  it.each(sections)(
    'redirige $path a la sección $hash del inicio',
    async ({ path, hash, heading }) => {
      const { wrapper, router } = await mountAt(path)

      expect(router.currentRoute.value.path).toBe('/')
      expect(router.currentRoute.value.hash).toBe(hash)
      expect(wrapper.text()).toContain(heading)
    },
  )

  it('muestra las habilidades con logos y sin niveles', async () => {
    const { wrapper } = await mountAt('/')

    expect(wrapper.text()).toContain('Vue 3')
    expect(wrapper.text()).toContain('Node.js')
    expect(wrapper.text()).not.toContain('Nivel')

    const frontendButton = wrapper
      .findAll('button')
      .find((button) => button.text().includes('Frontend'))

    expect(frontendButton).toBeDefined()
    await frontendButton?.trigger('click')

    expect(wrapper.text()).toContain('Vue 3')
    expect(wrapper.text()).not.toContain('Node.js')
  })

  it('muestra la página 404 para rutas desconocidas', async () => {
    const { wrapper } = await mountAt('/ruta-inexistente')

    expect(wrapper.find('h1').text()).toContain('Página no encontrada')
    expect(wrapper.text()).toContain('Volver al inicio')
  })
})
