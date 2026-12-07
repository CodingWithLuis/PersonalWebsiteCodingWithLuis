import { beforeEach, describe, it, expect } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import { useLocale } from '@/composables/useLocale'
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
  beforeEach(() => {
    window.localStorage.clear()
    useLocale().setLocale('es')
  })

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

  it('usa el modo oscuro por defecto', async () => {
    await mountAt('/')

    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('carga la página de detalles del proyecto de criptomonedas', async () => {
    const { wrapper, router } = await mountAt('/proyectos/criptomonedas')

    expect(router.currentRoute.value.name).toBe('project-crypto')
    expect(wrapper.find('h1').text()).toContain('Sistema de gestión de personal y criptomonedas')
    expect(wrapper.text()).toContain('Por motivos de privacidad con el cliente')
  })

  it('carga la página de detalles del directorio de proveedores de salud', async () => {
    const { wrapper, router } = await mountAt('/proyectos/directorio-proveedores')

    expect(router.currentRoute.value.name).toBe('project-health-directory')
    expect(wrapper.find('h1').text()).toContain('Sistema de directorio de proveedores de salud')
    expect(wrapper.text()).toContain('Por motivos de privacidad con el cliente en Estados Unidos')
  })

  it('cambia todo el contenido entre español e inglés', async () => {
    const { wrapper } = await mountAt('/')

    const switchButton = wrapper
      .findAll('button')
      .find((button) => button.attributes('aria-label') === 'Cambiar a inglés')

    expect(switchButton).toBeDefined()
    await switchButton?.trigger('click')

    expect(document.documentElement.lang).toBe('en')
    expect(wrapper.text()).toContain("Hi, I'm Luis Zelaya")
    expect(wrapper.text()).toContain('View projects')
    expect(wrapper.text()).toContain('About me')
    expect(wrapper.text()).toContain('Contact')
  })
})
