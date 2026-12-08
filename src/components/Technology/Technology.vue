<template>
  <section :id="SECTIONS.technologies" class="technologies-section">
    <div class="section-header">
      <p class="section-eyebrow">Stack</p>
      <h1 class="main-title">Technologies</h1>
      <p class="contact-subtitle">
        Tools and languages I work with day to day.
      </p>
    </div>

    <div class="tech-cards-container">
      <div 
        v-for="(icons, category) in groupedSkills" 
        :key="category" 
        class="tech-card card-hover-effect always-glow"
      >
        <h3>{{ category }}</h3>
        <div class="icons-list">
          <img 
            v-for="icon in icons" 
            :key="icon._id" 
            :src="urlFor(icon.icon).url()" 
            :alt="icon.name" 
            :title="icon.name" 
            class="tech-icon" 
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, shallowRef } from 'vue'
import { SECTIONS } from '../../config/sections'
import { fetchSkills } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import type { Skill } from '../../types/sanity'

const skills = shallowRef<Skill[]>([])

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
