<template>
  <section :id="SECTIONS.contact" class="contact-section">
    <div class="section-header">
      <p class="section-eyebrow">Get in touch</p>
      <h1 class="main-title">Contact with me</h1>
      <p class="contact-subtitle">
        Do you have a project in mind or are you looking for a technical collaboration?
      </p>
    </div>

    <div class="contact-container always-glow">
      <div class="contact-grid">
        <div class="contact-info">
          
          <div class="info-item">
            <i class="fas fa-envelope-open-text"></i>
            <div class="text-group">
              <h4>Email</h4>
              <p class="email-text">wcruzhernandez59@gmail.com</p> 
            </div>
          </div>

          <div class="info-item">
            <i class="fas fa-map-marker-alt"></i>
            <div class="text-group">
              <h4>Location</h4>
              <p>CDMX, Mexico</p> 
            </div>
          </div>
          
          <div class="social-links-large">
            <a href="https://www.linkedin.com/in/william-cruz-hernandez-7942a6187" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn">
              <i class="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com/Amonwill" target="_blank" rel="noopener" class="social-btn" aria-label="GitHub">
              <i class="fab fa-github"></i> 
            </a>
          </div>
        </div>

        <div class="contact-form-wrapper">
          <form @submit.prevent="handleSend" class="contact-form">
            <div class="input-group">
              <input v-model="form.name" type="text" placeholder="Full Name" required />
            </div>
            <div class="input-group">
              <input v-model="form.email" type="email" placeholder="Email Address" required />
            </div>
            <div class="input-group">
              <input v-model="form.subject" type="text" placeholder="Subject" required />
            </div>
            <div class="input-group">
              <textarea v-model="form.message" rows="5" placeholder="Tell me about the project..." required></textarea>
            </div>

            <button type="submit" class="cv-btn cv-btn-primary" :disabled="loading">
              <span v-if="!loading"> Send Message <i class="fas fa-paper-plane"></i></span>
              <span v-else>Sending... <i class="fas fa-spinner fa-spin"></i></span>
            </button>

            <p v-if="statusMsg" :class="['status-note', statusType]">{{ statusMsg }}</p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import emailjs from '@emailjs/browser'
import { SECTIONS } from '../../config/sections'

const emptyForm = () => ({ name: '', email: '', subject: '', message: '' })

const form = reactive(emptyForm())
const loading = ref(false)
const statusMsg = ref('')
const statusType = ref<'' | 'success' | 'error'>('')

const handleSend = async () => {
  loading.value = true
  statusMsg.value = ''

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: form.name,
        email: form.email,
        title: form.subject,
        message: form.message,
        time: new Date().toLocaleString(),
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    )

    statusMsg.value = 'Message sent successfully! I will get back to you as soon as possible.'
    statusType.value = 'success'
    Object.assign(form, emptyForm())
  } catch (error) {
    statusMsg.value = 'Error sending message. Please try again later.'
    statusType.value = 'error'
    console.error('EmailJS Error:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped src="./Contact.css"></style>
