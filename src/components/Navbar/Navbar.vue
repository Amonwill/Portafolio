<template>
  <nav class="navbar">
    <button class="burger" @click="menuOpen = !menuOpen" :aria-label="t('nav.openMenu')" :aria-expanded="menuOpen">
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
      >{{ t(item.labelKey) }}</a>
    </div>

    <div class="navbar-right">
      <button class="lang-btn" @click="toggleLocale" :aria-label="`${t('nav.otherLanguageShort')} – ${t('nav.switchLanguage')}`" :title="t('nav.switchLanguage')">
        {{ t('nav.otherLanguageShort') }}
      </button>

      <a href="https://github.com/Amonwill" target="_blank" rel="noopener" class="github-btn">GitHub</a>

      <div class="dark-toggle">
        <label class="switch">
          <input type="checkbox" :checked="isDark" @change="toggleTheme" :aria-label="t('nav.toggleTheme')" />
          <span class="slider">
            <span v-if="isDark" class="mode-icon">🌙</span>
            <span v-else class="mode-icon">☀️</span>
          </span>
        </label>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useLocale } from '../../composables/useLocale'
import { useScrollSpy } from '../../composables/useScrollSpy'
import { useTheme } from '../../composables/useTheme'
import { NAV_ITEMS, type SectionId } from '../../config/sections'
import { scrollToSection } from '../../utils/dom'

const menuOpen = ref(false)
const { isDark, init: initTheme, toggleTheme } = useTheme()
const { t, toggleLocale } = useLocale()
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
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => window.removeEventListener('resize', handleResize))
</script>

<style scoped src="./Navbar.css"></style>
