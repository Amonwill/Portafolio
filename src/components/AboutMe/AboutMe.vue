<template>
  <section :id="SECTIONS.about" class="about-me-section">
    <template v-if="!loading">
      <div class="section-header">
        <p class="section-eyebrow">Get to know me</p>
        <h1 class="main-title">About Me</h1>
        <p class="contact-subtitle">
          A bit about who I am, what drives me, and where I'm headed.
        </p>
      </div>

      <div class="about-me-card card-hover-effect always-glow">
        <div class="about-me-info">
          <h1 class="notranslate">{{ author?.name }}</h1>
          <h2 class="about-me-role">{{ author?.role }}</h2>

          <div v-if="bioParagraphs.length" class="bio-content">
            <p v-for="(paragraph, index) in bioParagraphs" :key="`bio-${index}`" class="bio-paragraph">
              {{ paragraph }}
            </p>
          </div>

          <div v-if="detailedBioParagraphs.length" class="detailed-bio">
            <p
              v-for="(paragraph, index) in detailedBioParagraphs"
              :key="`detailed-${index}`"
              class="bio-paragraph"
            >
              {{ paragraph }}
            </p>
          </div>

          <div class="about-me-links">
            <a v-if="author?.linkedin" :href="author.linkedin" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn">
              <i class="fab fa-linkedin"></i>
            </a>
            <a v-if="author?.email" :href="`mailto:${author.email}`" title="Email" aria-label="Email">
              <i class="fas fa-envelope"></i>
            </a>
            <a v-if="author?.github" :href="author.github" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">
              <i class="fab fa-github"></i>
            </a>
          </div>

          <div class="cv-download-group">
            <a v-if="cvEnUrl" :href="cvEnUrl" download class="cv-btn cv-btn-primary">
              <svg class="cv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/></svg>
              Download CV (EN)
            </a>
            <a v-if="cvEsUrl" :href="cvEsUrl" download class="cv-btn cv-btn-secondary">
              <svg class="cv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/></svg>
              Descargar CV (ES)
            </a>
          </div>
        </div>

        <div class="about-me-photo">
          <img v-if="photoUrl" class="about-me-photo-img" :src="photoUrl" :alt="author?.name || 'Profile photo'" />
        </div>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthor } from '../../composables/useAuthor'
import { SECTIONS } from '../../config/sections'
import { getFileUrl, urlFor } from '../../lib/sanity'
import { portableTextToPlain, splitParagraphs } from '../../utils/text'

const { author, loading } = useAuthor()

const bioParagraphs = computed(() => splitParagraphs(author.value?.bio))

const detailedBioParagraphs = computed(() => {
  const raw = author.value?.detailedBio
  if (!raw) return []
  return splitParagraphs(Array.isArray(raw) ? portableTextToPlain(raw) : raw)
})

const fileUrl = (ref?: string) => (ref ? getFileUrl(ref) : '')
const cvEnUrl = computed(() => fileUrl(author.value?.cvEn?.asset?._ref))
const cvEsUrl = computed(() => fileUrl(author.value?.cvEs?.asset?._ref))
const photoUrl = computed(() => (author.value?.photo ? urlFor(author.value.photo).url() : ''))
</script>

<style scoped src="./AboutMe.css"></style>
