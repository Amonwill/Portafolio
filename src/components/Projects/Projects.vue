<template>
  <section :id="SECTIONS.projects" class="projects-section">
    <SectionHeader
      :eyebrow="t('projects.eyebrow')"
      :title="t('projects.title')"
      :subtitle="t('projects.subtitle')"
    />

    <div class="filter-bar" v-if="availableFilters.length > 2">
      <button
        v-for="f in availableFilters"
        :key="f.value"
        type="button"
        class="filter-pill"
        :class="{ 'filter-pill--active': activeFilter === f.value }"
        :aria-pressed="activeFilter === f.value"
        @click="setFilter(f.value)"
      >
        {{ f.label }}
      </button>
    </div>

    <!-- El contenedor anima su altura al filtrar, para que lo de abajo no salte. -->
    <div ref="gridWrap" class="projects-grid-wrap">
      <transition-group name="project-fade" tag="div" class="projects-grid" @before-leave="pinLeaving">
        <RouterLink
          class="project-card glass-card"
          v-for="(proj, index) in filteredProjects"
          :key="slugOf(proj)"
          :to="{ name: 'project', params: { slug: slugOf(proj) } }"
          :style="{ '--i': index }"
        >
          <div class="project-img-banner">
            <img v-if="proj.image" :src="urlFor(proj.image).url()" :alt="proj.title" loading="lazy" decoding="async" />
          </div>
          <div class="project-info">
            <div class="project-title-row">
              <h3 class="project-title">{{ proj.title }}</h3>
              <span v-if="proj.projectType" class="project-type-tag">{{ t(`projects.type.${proj.projectType}`) }}</span>
            </div>
            <p class="project-desc">{{ localized(proj, 'desc') }}</p>
            <div class="project-techs">
              <span v-for="tech in proj.tech" :key="tech.name" class="tech-icon">
                <TechIcon :tech="tech" img-class="tech-img-icon" />
              </span>
            </div>
          </div>
        </RouterLink>
      </transition-group>
    </div>

    <p v-if="!filteredProjects.length" class="no-results">
      {{ t('projects.empty') }}
    </p>

    <ProjectModal v-if="selectedProject" :project="selectedProject" @close="closeProject" />
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '../base/SectionHeader.vue'
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectModal from './ProjectModal.vue'
import TechIcon from './TechIcon.vue'
import { PROJECT_TYPES } from './projectTypes'
import { useLocale } from '../../composables/useLocale'
import { SECTIONS } from '../../config/sections'
import { fetchProjects } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import { scrollToSection, setScrollLock } from '../../utils/dom'
import { slugify } from '../../utils/slug'
import { assignSlugs } from '../../utils/projectSlugs'
import { syncDocument } from '../../i18n'
import type { Project, ProjectType } from '../../types/sanity'

type Filter = 'all' | ProjectType

const projects = shallowRef<Project[]>([])
const loaded = ref(false)
const activeFilter = ref<Filter>('all')
const { t, localized, locale } = useLocale()
const route = useRoute()
const router = useRouter()

const availableFilters = computed(() => {
  const inUse = new Set(projects.value.map((p) => p.projectType).filter(Boolean))
  const options = PROJECT_TYPES.filter((type) => inUse.has(type)).map((type) => ({
    value: type as Filter,
    label: t(`projects.type.${type}`),
  }))
  return [{ value: 'all' as Filter, label: t('projects.all') }, ...options]
})

const filteredProjects = computed(() =>
  activeFilter.value === 'all'
    ? projects.value
    : projects.value.filter((p) => p.projectType === activeFilter.value),
)

// --- Animación del filtro ---
// Las columnas las fija el CSS según el ancho (3 / 2 / 1) y la fila se centra, así que
// cambiar de filtro solo mueve tarjetas: no rehace la cuadrícula.
const gridWrap = ref<HTMLElement | null>(null)
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Posición de cada tarjeta justo antes de filtrar. Se mide todo de una vez: si se midiera
// al irse cada una, las demás ya se habrían recolocado y las que salen saltarían.
type Box = { left: number; top: number; width: number; height: number }
let lastPositions = new WeakMap<Element, Box>()
const measureCards = () => {
  lastPositions = new WeakMap()
  gridWrap.value?.querySelectorAll<HTMLElement>('.project-card').forEach((el) => {
    lastPositions.set(el, { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
  })
}

/** La tarjeta que sale se queda fija donde estaba mientras se desvanece. */
const pinLeaving = (node: Element) => {
  const el = node as HTMLElement
  const box = lastPositions.get(el)
  if (!box) return
  el.style.left = `${box.left}px`
  el.style.top = `${box.top}px`
  el.style.width = `${box.width}px`
  el.style.height = `${box.height}px`
}

/** Cambia de filtro animando la altura de la sección de su valor actual al nuevo. */
const setFilter = async (value: Filter) => {
  if (value === activeFilter.value) return
  const wrap = gridWrap.value
  if (!wrap || reducedMotion()) {
    activeFilter.value = value
    return
  }
  measureCards()
  const from = wrap.offsetHeight
  wrap.style.height = `${from}px`
  activeFilter.value = value
  await nextTick()
  wrap.style.height = 'auto'
  const to = wrap.offsetHeight
  wrap.style.height = `${from}px`
  void wrap.offsetHeight // aplica la altura inicial antes de animar
  // Si la sección se encoge, espera a que las tarjetas que salen se desvanezcan;
  // mientras tanto recorta lo que sobresale para que no se encime con la sección de abajo.
  wrap.style.transitionDelay = to < from ? '0.18s' : '0s'
  wrap.classList.add('is-animating')
  wrap.style.height = `${to}px`
  const done = () => {
    wrap.style.height = ''
    wrap.style.transitionDelay = ''
    wrap.classList.remove('is-animating')
    wrap.removeEventListener('transitionend', done)
  }
  wrap.addEventListener('transitionend', done)
  window.setTimeout(done, 900) // por si transitionend no llega
}

// --- URL de cada proyecto: /projects/<slug> ---
// Ver utils/projectSlugs.ts (la misma lógica genera las páginas de vista previa en el build).
const slugs = computed(() => {
  const list = assignSlugs(projects.value)
  return new Map(projects.value.map((p, i) => [p, list[i]]))
})
const slugOf = (p: Project) => slugs.value.get(p) ?? slugify(p.title)

// El modal abierto lo decide la URL (así funcionan el botón "atrás" y los enlaces directos).
const selectedProject = computed(() => {
  if (route.name !== 'project') return null
  return projects.value.find((p) => slugOf(p) === route.params.slug) ?? null
})

watch(selectedProject, (p) => setScrollLock(!!p, true))

// Título de la pestaña con el nombre del proyecto abierto.
watch(
  [selectedProject, locale],
  ([p]) => {
    if (p) document.title = `${p.title} · ${t('meta.title')}`
    else syncDocument()
  },
)

// Enlace a un proyecto que no existe → volver al inicio.
watch([loaded, () => route.params.slug], ([isLoaded]) => {
  if (isLoaded && route.name === 'project' && !selectedProject.value) router.replace({ name: 'home' })
})

const closeProject = () => {
  // Si se abrió desde la página, "cerrar" = volver atrás. Si se llegó por un enlace directo,
  // no hay a dónde volver: se va al inicio y se muestra la sección de proyectos.
  if (window.history.state?.back) {
    router.back()
  } else {
    router.replace({ name: 'home' }).then(() => scrollToSection(SECTIONS.projects))
  }
}

onMounted(async () => {
  try {
    projects.value = await fetchProjects()
  } catch (error) {
    console.error('Error al cargar proyectos desde Sanity:', error)
  } finally {
    loaded.value = true
  }
})
</script>

<style scoped src="./Projects.css"></style>
