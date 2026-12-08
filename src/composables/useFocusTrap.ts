import { onBeforeUnmount, watch, type Ref } from 'vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'

/**
 * Mantiene el foco del teclado dentro de un modal mientras está activo:
 * - al abrirse, enfoca el contenedor;
 * - Tab / Shift+Tab dan la vuelta dentro del modal en lugar de ir a la página de atrás;
 * - al cerrarse, devuelve el foco al elemento que lo abrió (p. ej. la tarjeta).
 */
export function useFocusTrap(container: Ref<HTMLElement | null>, active: () => boolean) {
  let previouslyFocused: HTMLElement | null = null

  const focusables = () =>
    Array.from(container.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    )

  const onKeydown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || !container.value) return
    const items = focusables()
    if (!items.length) {
      event.preventDefault()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const current = document.activeElement as HTMLElement | null
    const inside = !!current && container.value.contains(current)

    if (event.shiftKey && (current === first || !inside || current === container.value)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (current === last || !inside)) {
      event.preventDefault()
      first.focus()
    }
  }

  const activate = () => {
    previouslyFocused = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', onKeydown)
    container.value?.focus({ preventScroll: true })
  }

  const deactivate = () => {
    document.removeEventListener('keydown', onKeydown)
    // preventScroll: devolver el foco no debe mover la página.
    if (previouslyFocused?.isConnected && previouslyFocused !== document.body) {
      previouslyFocused.focus({ preventScroll: true })
    }
    previouslyFocused = null
  }

  // Se activa cuando el modal está abierto Y su elemento ya existe en el DOM.
  watch(
    () => active() && !!container.value,
    (isActive, wasActive) => {
      if (isActive && !wasActive) activate()
      else if (!isActive && wasActive) deactivate()
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(() => {
    if (active()) deactivate()
  })
}
