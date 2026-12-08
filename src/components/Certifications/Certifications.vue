<template>
  <section :id="SECTIONS.certificates" class="certifications-section">
    <SectionHeader
      :eyebrow="t('certifications.eyebrow')"
      :title="t('certifications.title')"
      :subtitle="t('certifications.subtitle')"
    />

    <template v-if="badges.length > 0">
      <h2 class="category-title">{{ t('certifications.badges') }}</h2>

      <!--
        Cinta continua: el grupo de insignias se repite dos veces y la pista se desplaza -50%,
        así el bucle no tiene cortes. La copia es solo visual (aria-hidden, fuera del Tab).
        Si las insignias no llenan el ancho, se muestran quietas y centradas.
      -->
      <div
        ref="marqueeRef"
        class="badges-marquee"
        :class="{ 'is-static': !marqueeActive }"
        :style="{ '--marquee-duration': `${marqueeDuration}s` }"
      >
        <div class="badges-track">
          <div
            v-for="copy in marqueeActive ? 2 : 1"
            :key="copy"
            :ref="copy === 1 ? setGroupRef : undefined"
            class="badges-group"
            :aria-hidden="copy === 2 ? 'true' : undefined"
          >
            <a
              v-for="badge in badges"
              :key="`${copy}-${badge._id}`"
              class="badge-card card-hover-effect"
              :class="{ 'is-disabled': !badge.credlyUrl }"
              :href="badge.credlyUrl || '#'"
              :tabindex="copy === 2 ? -1 : undefined"
              target="_blank"
              rel="noopener"
              @click="!badge.credlyUrl && $event.preventDefault()"
            >
              <div class="badge-img-wrap" :style="{ '--img-ratio': badge.visual?.aspectRatio || 1 }">
                <img v-if="badge.visual?.src" :src="badge.visual.src" :alt="copy === 2 ? '' : badge.title" decoding="async" />
                <i v-else class="fas fa-award"></i>
              </div>
              <p class="badge-title">{{ badge.title }}</p>
              <div class="badge-meta">
                <span class="badge-category">{{ t('certifications.badge') }}</span>
                <span v-if="badge.area" class="badge-area">{{ label('certifications.area', badge.area) }}</span>
                <span v-if="badge.year" class="badge-year">{{ badge.year }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </template>

    <template v-if="certificates.length > 0">
      <h2 class="category-title" :style="badges.length > 0 ? 'margin-top: 5rem;' : ''">
        {{ t('certifications.certificates') }}
      </h2>

      <div class="kind-tabs area-tabs" v-if="availableAreas.length > 1">
        <button
          v-for="a in availableAreas"
          :key="a.value"
          type="button"
          class="filter-pill filter-pill--area"
          :class="{ 'filter-pill--active': activeArea === a.value }"
          :aria-pressed="activeArea === a.value"
          @click="setArea(a.value)"
        >
          {{ a.label }}
        </button>
      </div>

      <!-- Al filtrar o con "ver más / ver menos", las tarjetas se animan (ver useListTransition). -->
      <div v-if="displayedCertifications.length > 0" ref="certWrap" class="list-anim-wrap">
        <transition-group name="list" tag="div" class="certifications-grid list-anim" @before-leave="pinLeaving">
          <div
            v-for="(cert, index) in displayedCertifications"
            :key="cert._id"
            :style="{ '--i': index }"
            class="cert-card card-hover-effect"
            :class="{ 'is-disabled': !cert.visual }"
            :role="cert.visual ? 'button' : undefined"
            :tabindex="cert.visual ? 0 : undefined"
            @click="cert.visual && abrirModal(cert)"
            @keydown.enter.prevent="cert.visual && abrirModal(cert)"
            @keydown.space.prevent="cert.visual && abrirModal(cert)"
          >
            <div class="cert-img-banner" :class="{ 'cert-img-banner--pdf': cert.visual?.type === 'pdf' }">
              <img
                v-if="cert.visual?.type === 'image'"
                :src="cert.visual.src"
                :alt="cert.title"
                loading="lazy"
                decoding="async"
              />
              <template v-else-if="cert.visual?.type === 'pdf'">
                <i class="fas fa-file-pdf"></i>
                <span class="pdf-label">PDF</span>
              </template>
              <i v-else class="fas fa-certificate"></i>
            </div>
            <div class="cert-info">
              <div class="cert-header-meta">
                <p class="cert-category">{{ t('certifications.certificate').toLocaleUpperCase() }}</p>
                <span v-if="cert.area" class="cert-area">{{ label('certifications.area', cert.area) }}</span>
                <span class="cert-year">{{ cert.year }}</span>
              </div>
              <h3 class="cert-title">{{ cert.title }}</h3>
            </div>
          </div>
        </transition-group>
      </div>

      <p v-else class="no-results">{{ t('certifications.empty') }}</p>

      <div class="pagination-container" v-if="displayedCertifications.length > 0 && (hasLessCerts || hasMoreCerts)">
        <button v-if="hasLessCerts" @click="showLessCerts" class="cv-btn cv-btn-secondary">
          <i class="fas fa-chevron-up"></i> {{ t('certifications.seeLess') }}
        </button>
        <button v-if="hasMoreCerts" @click="showMoreCerts" class="cv-btn cv-btn-primary">
          {{ t('certifications.seeMore') }} <i class="fas fa-plus"></i>
        </button>
      </div>
    </template>
  </section>

  <Teleport to="body">
    <div v-if="certificadoSeleccionado" class="cert-modal-overlay" @click="cerrarModal">
      <div ref="certModalRef" class="cert-modal-content" tabindex="-1" role="dialog" aria-modal="true" :aria-label="certificadoSeleccionado.title" @click.stop>
        <button class="cert-modal-close" :aria-label="t('certifications.close')" @click="cerrarModal"><i class="fas fa-times"></i></button>
        
        <img v-if="certificadoSeleccionado.visual?.type === 'image'" :src="certificadoSeleccionado.visual.src" :alt="certificadoSeleccionado.title" />
        <iframe v-else-if="certificadoSeleccionado.visual?.type === 'pdf'" :src="certificadoSeleccionado.visual.href" :title="certificadoSeleccionado.title"></iframe>
        
        <div class="cert-modal-info">
          <h3>{{ certificadoSeleccionado.title }}</h3>
          <p class="cert-modal-desc" v-if="localized(certificadoSeleccionado, 'description')">
            {{ localized(certificadoSeleccionado, 'description') }}
          </p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import SectionHeader from '../base/SectionHeader.vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useLocale } from '../../composables/useLocale'
import { useWindowWidth } from '../../composables/useWindowWidth'
import { useFocusTrap } from '../../composables/useFocusTrap'
import { useListTransition } from '../../composables/useListTransition'
import { SECTIONS } from '../../config/sections'
import { fetchCertifications } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import { setScrollLock } from '../../utils/dom'
import type { Certification } from '../../types/sanity'

type ImageVisual = { type: 'image'; src: string; aspectRatio?: number }
type PdfVisual = { type: 'pdf'; href: string; name?: string }
type Visual = ImageVisual | PdfVisual

type BadgeView = Certification & { category: string; visual: ImageVisual | null }
type CertView = Pick<Certification, '_id' | 'title' | 'area' | 'year' | 'description' | 'description_es'> & {
  category?: string
  visual: Visual | null
}

const AREAS = [
  'Web Development',
  'Software Development',
  'Data Science',
  'Data Analytics',
  'Artificial Intelligence',
  'Cloud & DevOps',
  'Databases',
  'Cybersecurity',
  'Project Management',
  'Essential Skills',
  'Other',
]

const CERT_STEP_MOBILE = 4
const CERT_STEP_DESKTOP = 8

const byRecency = (a: Certification, b: Certification) =>
  new Date(b._createdAt || 0).getTime() - new Date(a._createdAt || 0).getTime()

const certificateVisual = (c: Certification): Visual | null => {
  if (c.certificateImage) return { type: 'image', src: urlFor(c.certificateImage).url() }
  if (c.certificatePdf?.asset) {
    return { type: 'pdf', href: c.certificatePdf.asset.url, name: c.certificatePdf.asset.originalFilename }
  }
  return null
}

// --- Datos ---
const items = shallowRef<Certification[]>([])
const width = useWindowWidth()
const { t, label, localized } = useLocale()

const rawBadges = computed(() => items.value.filter((c) => c.kind === 'badge').sort(byRecency))

const badges = computed<BadgeView[]>(() =>
  rawBadges.value.map((b) => ({
    ...b,
    category: 'Badge',
    visual: b.badgeImage
      ? { type: 'image', src: urlFor(b.badgeImage).url(), aspectRatio: b.badgeAspectRatio || 1 }
      : null,
  })),
)

// Los badges que además tienen certificado (imagen o PDF) aparecen también en la lista de certificados.
const badgeCertificates = computed<CertView[]>(() =>
  rawBadges.value
    .map((b) => ({ b, visual: certificateVisual(b) }))
    .filter(({ visual }) => visual !== null)
    .map(({ b, visual }) => ({
      _id: `${b._id}-cert`,
      title: b.title,
      category: 'Badge',
      area: b.area,
      year: b.year,
      description: b.description,
      description_es: b.description_es,
      visual,
    })),
)

const standaloneCertificates = computed<CertView[]>(() =>
  items.value
    .filter((c) => c.kind === 'certificate')
    .sort(byRecency)
    .map((c) => ({ ...c, category: 'Certificate', visual: certificateVisual(c) })),
)

const certificates = computed(() => [...badgeCertificates.value, ...standaloneCertificates.value])

// --- Filtro por área ---
const activeArea = ref('all')

const availableAreas = computed(() => {
  const used = new Set(certificates.value.map((c) => c.area).filter(Boolean))
  const options = AREAS.filter((a) => used.has(a)).map((a) => ({
    value: a,
    label: label('certifications.area', a),
  }))
  return options.length ? [{ value: 'all', label: t('certifications.allAreas') }, ...options] : []
})

const areaFilteredCertificates = computed(() =>
  activeArea.value === 'all'
    ? certificates.value
    : certificates.value.filter((c) => c.area === activeArea.value),
)

// --- Paginación ---
const certStep = computed(() => (width.value <= 768 ? CERT_STEP_MOBILE : CERT_STEP_DESKTOP))

const visibleCertCount = ref(certStep.value)
watch(certStep, (step) => {
  visibleCertCount.value = step
})

// --- Animación de la cuadrícula (filtro por área y ver más / ver menos) ---
const certWrap = ref<HTMLElement | null>(null)
const { pinLeaving, run } = useListTransition(certWrap, '.cert-card')

const setArea = (value: string) => {
  if (value === activeArea.value) return
  run(() => {
    activeArea.value = value
    visibleCertCount.value = certStep.value
  })
}

// --- Cinta de insignias ---
const MARQUEE_SPEED = 35 // píxeles por segundo: desplazamiento suave
const marqueeRef = ref<HTMLElement | null>(null)
const groupEl = ref<HTMLElement | null>(null)
const marqueeActive = ref(false)
const marqueeDuration = ref(30)
const setGroupRef = (el: unknown) => {
  groupEl.value = (el as HTMLElement | null) ?? null
}

/** Solo se anima si las insignias son más anchas que el espacio disponible. */
const measureMarquee = () => {
  const container = marqueeRef.value
  const group = groupEl.value
  if (!container || !group) return
  const groupWidth = group.scrollWidth
  marqueeActive.value = groupWidth > container.clientWidth
  marqueeDuration.value = Math.max(20, Math.round(groupWidth / MARQUEE_SPEED))
}

let resizeObserver: ResizeObserver | null = null
watch([marqueeRef, groupEl], ([container, group]) => {
  resizeObserver?.disconnect()
  if (!container || !group) return
  resizeObserver = new ResizeObserver(measureMarquee)
  resizeObserver.observe(container)
  resizeObserver.observe(group)
}, { flush: 'post' })
watch(badges, () => nextTick(measureMarquee))

const displayedCertifications = computed(() =>
  areaFilteredCertificates.value.slice(0, visibleCertCount.value),
)
const hasMoreCerts = computed(() => visibleCertCount.value < areaFilteredCertificates.value.length)
const hasLessCerts = computed(() => visibleCertCount.value > certStep.value)
const showMoreCerts = () => run(() => (visibleCertCount.value += certStep.value))
const showLessCerts = () =>
  run(() => (visibleCertCount.value = Math.max(certStep.value, visibleCertCount.value - certStep.value)))

// --- Modal ---
const certificadoSeleccionado = ref<CertView | null>(null)
const certModalRef = ref<HTMLElement | null>(null)
useFocusTrap(certModalRef, () => !!certificadoSeleccionado.value)

const abrirModal = (cert: CertView) => {
  certificadoSeleccionado.value = cert
  setScrollLock(true)
}
const cerrarModal = () => {
  certificadoSeleccionado.value = null
  setScrollLock(false)
}
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && certificadoSeleccionado.value) cerrarModal()
}

onMounted(async () => {
  window.addEventListener('keydown', onKeydown)
  try {
    items.value = await fetchCertifications()
  } catch (error) {
    console.error('Error al cargar certificaciones desde Sanity:', error)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  resizeObserver?.disconnect()
})
</script>

<style scoped src="./Certifications.css"></style>
