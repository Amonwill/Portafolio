const HEADER_OFFSET = 70

/** Desplaza la página hasta una sección dejando espacio para el navbar fijo. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  window.scrollTo({ top, behavior: 'smooth' })
}

/**
 * Bloquea el scroll del body mientras hay un modal abierto.
 * `withModalClass` añade `modal-active` al <html> (oculta el navbar y desenfoca el fondo).
 */
export function setScrollLock(locked: boolean, withModalClass = false) {
  document.body.style.overflow = locked ? 'hidden' : ''
  if (withModalClass) document.documentElement.classList.toggle('modal-active', locked)
}
