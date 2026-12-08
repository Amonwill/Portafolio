import { nextTick, type Ref } from 'vue'

type Box = { left: number; top: number; width: number; height: number }

/**
 * Animación al filtrar o paginar una lista de tarjetas (proyectos, certificados).
 * Se usa junto con <TransitionGroup name="list" class="list-anim"> dentro de un
 * contenedor `.list-anim-wrap` (estilos en styles/list-transition.css):
 *   - las tarjetas que salen se desvanecen fijas en su sitio (pinLeaving);
 *   - las que se quedan se deslizan a su nuevo lugar y las nuevas entran escalonadas;
 *   - el contenedor anima su altura para que lo de abajo no salte (run).
 */
export function useListTransition(wrap: Ref<HTMLElement | null>, itemSelector: string) {
  // Se mide todo antes del cambio: si se midiera al irse cada tarjeta,
  // las demás ya se habrían recolocado y las que salen saltarían.
  let positions = new WeakMap<Element, Box>()

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const measure = () => {
    positions = new WeakMap()
    wrap.value?.querySelectorAll<HTMLElement>(itemSelector).forEach((el) => {
      positions.set(el, { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
    })
  }

  /** Hook @before-leave del TransitionGroup. */
  const pinLeaving = (node: Element) => {
    const el = node as HTMLElement
    const box = positions.get(el)
    if (!box) return
    el.style.left = `${box.left}px`
    el.style.top = `${box.top}px`
    el.style.width = `${box.width}px`
    el.style.height = `${box.height}px`
  }

  /** Aplica el cambio (filtro, ver más…) animando la altura del contenedor. */
  const run = async (change: () => void) => {
    const el = wrap.value
    if (!el || reducedMotion()) {
      change()
      return
    }
    measure()
    const from = el.offsetHeight
    el.style.height = `${from}px`
    change()
    await nextTick()
    el.style.height = 'auto'
    const to = el.offsetHeight
    el.style.height = `${from}px`
    void el.offsetHeight // aplica la altura inicial antes de animar
    // Si se encoge, espera a que las tarjetas que salen se desvanezcan;
    // mientras tanto recorta lo que sobresale para no encimarse con la sección de abajo.
    el.style.transitionDelay = to < from ? '0.18s' : '0s'
    el.classList.add('is-animating')
    el.style.height = `${to}px`
    const done = () => {
      el.style.height = ''
      el.style.transitionDelay = ''
      el.classList.remove('is-animating')
      el.removeEventListener('transitionend', done)
    }
    el.addEventListener('transitionend', done)
    window.setTimeout(done, 900) // por si transitionend no llega
  }

  return { pinLeaving, run }
}
