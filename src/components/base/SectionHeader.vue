<template>
  <div class="section-header">
    <p class="section-eyebrow">{{ eyebrow }}</p>
    <h1 class="main-title">{{ title }}</h1>
    <p v-if="subtitle" class="contact-subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
// Encabezado común de cada sección (antes copiado, con sus estilos, en 5 componentes).
defineProps<{
  eyebrow: string
  title: string
  subtitle?: string
}>()
</script>

<style scoped>
/*
 * Variantes por sección: la sección puede definir estas variables en su raíz.
 *   --section-title-size     tamaño del título (por defecto clamp(2rem, 5vw, 3.5rem))
 *   --section-title-size-md  tamaño del título a ≤950px (por defecto 2.5rem)
 *   --section-title-leading  interlineado del título
 *   --section-subtitle-size  tamaño del subtítulo (por defecto 1rem)
 */
.section-header {
  text-align: center;
  margin-bottom: 4.5rem;
}

.section-eyebrow {
  font-size: 0.74rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--glow-a);
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 1rem;
}

.section-eyebrow::before {
  content: '';
  width: 22px;
  height: 1px;
  background: var(--glow-a);
  display: inline-block;
}

.main-title {
  font-family: var(--name-font, 'Fraunces', serif);
  font-size: var(--section-title-size, clamp(2rem, 5vw, 3.5rem));
  line-height: var(--section-title-leading);
  font-weight: 800;
  color: var(--h1-color);
  margin-bottom: 1.2rem;
  text-transform: uppercase;
  letter-spacing: -1px;
}

.contact-subtitle {
  font-size: var(--section-subtitle-size, 1rem);
  color: var(--text-main);
  opacity: 0.85;
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
}

@media (max-width: 950px) {
  .main-title {
    /* min(…, 9vw): en teléfonos angostos (<445px) evita que palabras largas
       como "CERTIFICACIONES" se salgan de la pantalla. */
    font-size: min(var(--section-title-size-md, 2.5rem), 9vw);
  }
}
</style>
