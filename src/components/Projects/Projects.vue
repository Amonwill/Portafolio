<template>
  <section :id="SECTIONS.projects" class="projects-section">
    <div class="section-header">
      <p class="section-eyebrow">Work</p>
      <h1 class="main-title">Projects</h1>
      <p class="contact-subtitle">
        A selection of things I've built, from concept to deployment.
      </p>
    </div>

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
      <div
        class="project-card"
        v-for="proj in filteredProjects"
        :key="proj.slug?.current ?? proj.title"
        @click="openProject(proj)"
      >
        <div class="project-img-banner">
          <img v-if="proj.image" :src="urlFor(proj.image).url()" :alt="proj.title" />
        </div>
        <div class="project-info">
          <div class="project-title-row">
            <h3 class="project-title">{{ proj.title }}</h3>
            <span v-if="proj.projectType" class="project-type-tag">{{ PROJECT_TYPE_LABELS[proj.projectType] }}</span>
          </div>
          <p class="project-desc">{{ proj.desc }}</p>
          <div class="project-techs">
            <span v-for="t in proj.tech" :key="t.name" class="tech-icon">
              <TechIcon :tech="t" img-class="tech-img-icon" />
            </span>
          </div>
        </div>
      </div>
    </transition-group>

    <p v-if="!filteredProjects.length" class="no-results">
      No projects found for this category yet.
    </p>

    <ProjectModal v-if="selectedProject" :project="selectedProject" @close="closeProject" />
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from 'vue'
import ProjectModal from './ProjectModal.vue'
import TechIcon from './TechIcon.vue'
import { PROJECT_TYPE_LABELS } from './projectTypes'
import { useWindowWidth } from '../../composables/useWindowWidth'
import { SECTIONS } from '../../config/sections'
import { fetchProjects } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import { setScrollLock } from '../../utils/dom'
import type { Project, ProjectType } from '../../types/sanity'

type Filter = 'all' | ProjectType

const projects = shallowRef<Project[]>([])
const selectedProject = ref<Project | null>(null)
const activeFilter = ref<Filter>('all')
const width = useWindowWidth()

const availableFilters = computed(() => {
  const inUse = new Set(projects.value.map((p) => p.projectType).filter(Boolean))
  const options = (Object.keys(PROJECT_TYPE_LABELS) as ProjectType[])
    .filter((type) => inUse.has(type))
    .map((type) => ({ value: type as Filter, label: PROJECT_TYPE_LABELS[type] }))
  return [{ value: 'all' as Filter, label: 'All' }, ...options]
})

const filteredProjects = computed(() =>
  activeFilter.value === 'all'
    ? projects.value
    : projects.value.filter((p) => p.projectType === activeFilter.value),
)

const maxCols = computed(() => (width.value <= 600 ? 1 : width.value <= 900 ? 2 : 3))
const gridColumns = computed(() => Math.max(1, Math.min(filteredProjects.value.length || 1, maxCols.value)))

const openProject = (proj: Project) => {
  selectedProject.value = proj
  setScrollLock(true, true)
}

const closeProject = () => {
  selectedProject.value = null
  setScrollLock(false, true)
}

onMounted(async () => {
  try {
    projects.value = await fetchProjects()
  } catch (error) {
    console.error('Error al cargar proyectos desde Sanity:', error)
  }
})
</script>

<style scoped src="./Projects.css"></style>
