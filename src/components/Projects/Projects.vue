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
        @click="activeFilter = f.value"
      >
        {{ f.label }}
      </button>
    </div>

    <transition-group name="project-fade" tag="div" class="projects-grid" :style="{ '--cols': gridColumns }">
      <RouterLink
        class="project-card glass-card"
        v-for="proj in filteredProjects"
        :key="slugOf(proj)"
        :to="{ name: 'project', params: { slug: slugOf(proj) } }"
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

    <p v-if="!filteredProjects.length" class="no-results">
      {{ t('projects.empty') }}
    </p>

    <ProjectModal v-if="selectedProject" :project="selectedProject" @close="closeProject" />
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '../base/SectionHeader.vue'
import { computed, onMounted, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectModal from './ProjectModal.vue'
import TechIcon from './TechIcon.vue'
import { PROJECT_TYPES } from './projectTypes'
import { useLocale } from '../../composables/useLocale'
import { useWindowWidth } from '../../composables/useWindowWidth'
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
const width = useWindowWidth()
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

const maxCols = computed(() => (width.value <= 600 ? 1 : width.value <= 900 ? 2 : 3))
const gridColumns = computed(() => Math.max(1, Math.min(filteredProjects.value.length || 1, maxCols.value)))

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
