<script setup lang="ts">
import Navbar from './components/Navbar/Navbar.vue'
import Home from './views/Home.vue'
import BackgroundCanvas from './components/Background/BackgroundCanvas.vue'
</script>

<template>
  <div class="app-container">
    <BackgroundCanvas />
    <Navbar />
    <Home />
  </div>
</template>
