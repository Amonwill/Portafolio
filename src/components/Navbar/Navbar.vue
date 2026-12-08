<template>
  <nav class="navbar">
    <button class="burger" @click="menuOpen = !menuOpen" aria-label="Open Menu" :aria-expanded="menuOpen">
      <span></span><span></span><span></span>
    </button>

    <div class="nav-links" :class="{ open: menuOpen }">
      <a
        v-for="item in NAV_ITEMS"
        :key="item.id"
        :href="`#${item.id}`"
        :class="{ active: currentSection === item.id }"
        :aria-current="currentSection === item.id ? 'true' : undefined"
        @click.prevent="goTo(item.id)"
      >{{ item.label }}</a>
    </div>

    <div class="navbar-right">
      <button class="lang-btn notranslate" @click="toggleLanguage" aria-label="Translate page">
        {{ currentLang === 'en' ? 'ES' : 'EN' }}
      </button>

      <a href="https://github.com/Amonwill" target="_blank" rel="noopener" class="github-btn">GitHub</a>

      <div class="dark-toggle">
        <label class="switch">
          <input type="checkbox" :checked="isDark" @change="toggleTheme" aria-label="Toggle dark mode" />
          <span class="slider">
            <span v-if="isDark" class="mode-icon">🌙</span>
            <span v-else class="mode-icon">☀️</span>
          </span>
        </label>
      </div>
    </div>

    <div id="google_translate_element" class="notranslate"></div>
  </nav>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useGoogleTranslate } from '../../composables/useGoogleTranslate'
import { useScrollSpy } from '../../composables/useScrollSpy'
import { useTheme } from '../../composables/useTheme'
import { NAV_ITEMS, type SectionId } from '../../config/sections'
import { scrollToSection } from '../../utils/dom'

const menuOpen = ref(false)
const { isDark, init: initTheme, toggleTheme } = useTheme()
const { currentLang, init: initTranslate, toggleLanguage } = useGoogleTranslate()
const currentSection = useScrollSpy(NAV_ITEMS.map((item) => item.id))

const goTo = (id: SectionId) => {
  scrollToSection(id)
  currentSection.value = id
  menuOpen.value = false
}

const handleResize = () => {
  if (window.innerWidth > 900) menuOpen.value = false
}

onMounted(() => {
  initTheme()
  initTranslate()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => window.removeEventListener('resize', handleResize))
</script>

<style scoped src="./Navbar.css"></style>
