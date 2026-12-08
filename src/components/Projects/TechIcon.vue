<template>
  <img v-if="tech.iconType === 'Image' && tech.image" :src="urlFor(tech.image).url()" :alt="tech.name" :class="imgClass" />
  <i
    v-else-if="tech.iconType === 'FontAwesome'"
    :class="[tech.iconClass, faClass]"
    :style="{ color: tech.color }"
    :title="tech.name"
    aria-hidden="true"
  ></i>
  <span v-else :class="emojiClass">{{ tech.emoji }}</span>
</template>

<script setup lang="ts">
import { urlFor } from '../../lib/sanity'
import type { Tech } from '../../types/sanity'

// Ícono de tecnología (imagen, Font Awesome o emoji). Antes se repetía en la tarjeta y en el modal.
defineProps<{
  tech: Tech
  imgClass?: string
  faClass?: string
  emojiClass?: string
}>()
</script>
