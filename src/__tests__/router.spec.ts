import { describe, it, expect } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import { routes } from '@/router'
import App from '../App.vue'

const pages = [
  {
    path: '/sobre-mi',
    heading: 'Experiencia creando productos y enseñando',
  },
  {
    path: '/docencia',
    heading: 'Enseñar programación en la universidad',
  },
  {
    path: '/habilidades',
    heading: 'Tecnologías y fortalezas que uso a diario',
  },
  {
    path: '/proyectos',
    heading: 'Trabajo que resuelve problemas reales',
  },
  {
    path: '/youtube',
    heading: 'Código con Luis, mi canal en español',
  },
  {
    path: '/cursos',
    heading: 'Cursos de YouTube que puedo acompañarte a terminar',
  },
  {
    path: '/contacto',
    heading: '¿Trabajamos juntos?',
  },
]

async function mountAt(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, { global: { plugins: [router] } })
  await flushPromises()

  return wrapper
}

describe('rutas del portafolio', () => {
  it.each(pages)('renderiza $path con un h1 propio', async ({ path, heading }) => {
    const wrapper = await mountAt(path)

    expect(wrapper.find('h1').text()).toContain(heading)
  })

  it('muestra las habilidades con logos y sin niveles', async () => {
    const wrapper = await mountAt('/habilidades')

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
    const wrapper = await mountAt('/ruta-inexistente')

    expect(wrapper.find('h1').text()).toContain('Página no encontrada')
    expect(wrapper.text()).toContain('Volver al inicio')
  })
})
