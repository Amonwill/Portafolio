<template>
  <main class="home-content">
    <header :id="SECTIONS.home" class="home-hero">
      <div class="hero-card card-hover-effect">
        <p class="hero-eyebrow">{{ t('hero.eyebrow') }}</p>
        <h1 v-if="!loading" class="hero-name">{{ author?.name }}</h1>
        <p v-if="!loading && role" class="hero-role">{{ role }}</p>
        <p v-if="!loading && shortBio" class="hero-desc">{{ shortBio }}</p>

        <div class="hero-cta">
          <button class="btn btn-primary" @click="scrollToSection(SECTIONS.projects)">
            {{ t('hero.seeWork') }}
          </button>
          <button class="btn btn-ghost" @click="scrollToSection(SECTIONS.contact)">
            {{ t('hero.contactMe') }}
          </button>
        </div>
      </div>

      <div class="hero-orb-wrap">
        <div class="hero-orb" ref="heroOrb"></div>
      </div>

      <p class="scroll-hint">{{ t('hero.scrollHint') }}</p>
    </header>

    <AboutMe />
    <Projects />
    <Technology />
    <Certifications />
    <Contact />

    <footer class="home-footer">
      <div class="footer-content">
        <p>
          {{ t('footer.builtBy') }} <span class="footer-name">{{ author?.name }}</span>
        </p>
        <p class="footer-meta">
          &copy; {{ year }} ·
          <button class="back-to-top" @click="scrollToSection(SECTIONS.home)">
            {{ t('footer.backToTop') }}
          </button>
        </p>
      </div>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AboutMe from '../components/AboutMe/AboutMe.vue'
import Projects from '../components/Projects/Projects.vue'
import Technology from '../components/Technology/Technology.vue'
import Certifications from '../components/Certifications/Certifications.vue'
import Contact from '../components/Contact/Contact.vue'
import { useAuthor } from '../composables/useAuthor'
import { useLocale } from '../composables/useLocale'
import { SECTIONS } from '../config/sections'
import { scrollToSection } from '../utils/dom'
import { splitParagraphs } from '../utils/text'

const { author, loading } = useAuthor()
const { t, localized } = useLocale()
const role = computed(() => localized(author.value, 'role'))
const shortBio = computed(() => splitParagraphs(localized(author.value, 'bio'))[0] ?? '')
const year = new Date().getFullYear()
const heroOrb = ref<HTMLElement | null>(null)

// Mini red decorativa (nodos + líneas) del hero.
const buildOrb = (container: HTMLElement) => {
  const NS = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('viewBox', '0 0 300 300')

  const el = (tag: string, attrs: Record<string, string | number>) => {
    const node = document.createElementNS(NS, tag)
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v))
    svg.appendChild(node)
  }

  const pts: [number, number][] = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2
    const r = 70 + Math.random() * 50
    return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r]
  })

  pts.forEach(([x1, y1], i) => {
    for (let j = i + 1; j < pts.length; j++) {
      const [x2, y2] = pts[j]
      if (Math.hypot(x1 - x2, y1 - y2) < 110) {
        el('line', {
          x1, y1, x2, y2,
          stroke: 'var(--glow-a, #1ed760)',
          'stroke-opacity': 0.35,
          'stroke-width': 1,
        })
      }
    }
  })

  pts.forEach(([cx, cy], i) => {
    el('circle', {
      cx, cy,
      r: 3 + Math.random() * 4,
      fill: i % 2 === 0 ? 'var(--glow-a, #1ed760)' : 'var(--glow-c, #ffd700)',
    })
  })

  el('circle', {
    cx: 150, cy: 150, r: 44,
    fill: 'none',
    stroke: 'var(--glow-b, #400080)',
    'stroke-width': 1.4,
    'stroke-dasharray': '4 5',
  })

  container.appendChild(svg)
}

onMounted(() => {
  if (heroOrb.value) buildOrb(heroOrb.value)
})
</script>

<style scoped src="./Home.css"></style>
