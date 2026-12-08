<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content always-glow" tabindex="-1" ref="modalContentRef" role="dialog" aria-modal="true" :aria-label="project.title">
      <button class="close-btn" @click="$emit('close')" :aria-label="t('projects.close')">&times;</button>

      <!-- Superior: Título y Badges -->
      <div class="modal-header">
        <h1>{{ project.title }}</h1>
        <div class="modal-badges">
          <span v-if="project.projectType" class="type-badge">
            {{ projectTypeLabel }}
          </span>
          <span
            v-if="project.status"
            class="status-badge"
            :class="project.status.toLowerCase().replace(/\s+/g, '-')"
          >
            {{ label('projects.status', project.status) }}
          </span>
        </div>
      </div>

      <!-- Medio: Carrusel de Imágenes -->
      <div class="modal-carousel" v-if="allImages.length">
        <button class="carousel-btn prev" :aria-label="t('projects.prevImage')" @click="prevImage" v-if="allImages.length > 1">&#10094;</button>
        
        <div class="carousel-track-container">
          <div class="carousel-track" :style="{ transform: `translateX(-${currentImageIndex * 100}%)` }">
            <div v-for="(img, idx) in allImages" :key="idx" class="carousel-slide">
              <img :src="urlFor(img).url()" class="carousel-img" :alt="t('projects.imageAlt')" />
            </div>
          </div>
        </div>

        <button class="carousel-btn next" :aria-label="t('projects.nextImage')" @click="nextImage" v-if="allImages.length > 1">&#10095;</button>
        
        <!-- Indicadores (Puntos) -->
        <div class="carousel-dots" v-if="allImages.length > 1">
          <span 
            v-for="(_, idx) in allImages" 
            :key="'dot-' + idx" 
            class="dot" 
            :class="{ active: idx === currentImageIndex }" 
            @click="currentImageIndex = idx"
          ></span>
        </div>
      </div>

      <!-- Inferior: Información del Proyecto -->
      <div class="modal-info-bottom">
        <div class="info-section">
          <h3>{{ t('projects.aboutProject') }}</h3>
          <div v-if="descriptionParagraphs.length" class="project-desc-content">
            <p
              v-for="(paragraph, index) in descriptionParagraphs"
              :key="`project-desc-${index}`"
              class="project-desc-paragraph"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <div class="info-section">
          <h3>{{ t('projects.technologies') }}</h3>
          <div class="tech-chips-container">
            <div v-for="t in project.tech" :key="t.name" class="tech-chip">
              <TechIcon :tech="t" img-class="chip-icon-img" fa-class="chip-icon-fa" emoji-class="chip-icon-emoji" />
              <span class="chip-text">{{ t.name }}</span>
            </div>
          </div>
        </div>

        <div class="modal-links">
          <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="cv-btn cv-btn-primary">
            <i class="fab fa-github"></i> {{ t('projects.code') }}
          </a>
          <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" class="cv-btn cv-btn-secondary">
            <i class="fas fa-external-link-alt"></i> {{ t('projects.live') }}
          </a>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useFocusTrap } from '../../composables/useFocusTrap'
import TechIcon from './TechIcon.vue'
import { useLocale } from '../../composables/useLocale'
import { urlFor } from '../../lib/sanity'
import { splitParagraphs } from '../../utils/text'
import type { Project } from '../../types/sanity'
import type { SanityImageSource } from '@sanity/image-url'

const props = defineProps<{ project: Project }>()
const emit = defineEmits<{ close: [] }>()
const modalContentRef = ref<HTMLElement | null>(null)
const { t, label, localized } = useLocale()
// El modal solo existe mientras está abierto: el foco queda dentro y vuelve a la tarjeta al cerrarse.
useFocusTrap(modalContentRef, () => true)

// --- Carrusel ---
const currentImageIndex = ref(0)
const allImages = computed<SanityImageSource[]>(() => {
  const images: SanityImageSource[] = []
  if (props.project.image) images.push(props.project.image)
  if (props.project.gallery?.length) images.push(...props.project.gallery)
  return images
})

const prevImage = () => {
  const n = allImages.value.length
  currentImageIndex.value = (currentImageIndex.value - 1 + n) % n
}
const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % allImages.value.length
}

const descriptionParagraphs = computed(() =>
  splitParagraphs(localized(props.project, 'detailedDesc') || localized(props.project, 'desc')),
)

const projectTypeLabel = computed(() =>
  props.project.projectType ? t(`projects.type.${props.project.projectType}`) : '',
)

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close')
  else if (event.key === 'ArrowLeft' && allImages.value.length > 1) prevImage()
  else if (event.key === 'ArrowRight' && allImages.value.length > 1) nextImage()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped src="./ProjectModal.css"></style>
