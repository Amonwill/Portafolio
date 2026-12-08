<template>
  <section :id="SECTIONS.technologies" class="technologies-section">
    <SectionHeader
      :eyebrow="t('technologies.eyebrow')"
      :title="t('technologies.title')"
      :subtitle="t('technologies.subtitle')"
    />

    <div class="tech-cards-container">
      <div 
        v-for="(icons, category) in groupedSkills" 
        :key="category" 
        class="tech-card card-hover-effect always-glow"
      >
        <h3>{{ label('technologies.category', String(category)) }}</h3>
        <div class="icons-list">
          <img 
            v-for="icon in icons" 
            :key="icon._id" 
            :src="urlFor(icon.icon).url()" 
            :alt="icon.name" 
            :title="icon.name"
            class="tech-icon"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '../base/SectionHeader.vue'
import { computed, onMounted, shallowRef } from 'vue'
import { useLocale } from '../../composables/useLocale'
import { SECTIONS } from '../../config/sections'
import { fetchSkills } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import type { Skill } from '../../types/sanity'

const skills = shallowRef<Skill[]>([])
const { t, label } = useLocale()

const groupedSkills = computed(() => {
  const groups: Record<string, Skill[]> = {}
  for (const skill of skills.value) {
    ;(groups[skill.category] ??= []).push(skill)
  }
  return groups
})

onMounted(async () => {
  try {
    skills.value = await fetchSkills()
  } catch (error) {
    console.error('Error al cargar tecnologías desde Sanity:', error)
  }
})
</script>

<style scoped src="./Technology.css"></style>
