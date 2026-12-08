import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Indica qué sección está visible mientras el usuario hace scroll. */
export function useScrollSpy(ids: readonly string[], initial = ids[0]) {
  const current = ref(initial)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) current.value = entry.target.id
        }
      },
      { rootMargin: '-30% 0px -70% 0px', threshold: 0 },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
      else console.warn(`[useScrollSpy] No existe ninguna sección con id="${id}"`)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return current
}
