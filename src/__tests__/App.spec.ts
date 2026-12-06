import { describe, it, expect } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import { routes } from '@/router'
import App from '../App.vue'

async function mountAt(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, { global: { plugins: [router] } })
  await flushPromises()

  return { wrapper, router }
}

describe('App', () => {
  it('renderiza el hero en la página de inicio', async () => {
    const { wrapper } = await mountAt('/')

    expect(wrapper.text()).toContain('Hola, soy Luis')
    expect(wrapper.text()).toContain('Ver proyectos')
    expect(wrapper.text()).toContain('Explorar cursos')
  })

  it('muestra los enlaces de navegación entre páginas', async () => {
    const { wrapper } = await mountAt('/')

    expect(wrapper.text()).toContain('Sobre mí')
    expect(wrapper.text()).toContain('Docencia')
    expect(wrapper.text()).toContain('Habilidades')
    expect(wrapper.text()).toContain('Proyectos')
    expect(wrapper.text()).toContain('Cursos')
    expect(wrapper.text()).toContain('Contacto')
  })
})
