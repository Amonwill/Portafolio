import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Ancho de ventana reactivo; reemplaza los listeners de `resize` repetidos en cada sección. */
export function useWindowWidth() {
  const width = ref(typeof window === 'undefined' ? 1200 : window.innerWidth)
  const update = () => {
    width.value = window.innerWidth
  }

  onMounted(() => {
    update()
    window.addEventListener('resize', update)
  })
  onBeforeUnmount(() => window.removeEventListener('resize', update))

  return width
}
