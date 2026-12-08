<template>
  <section :id="SECTIONS.contact" class="contact-section">
    <SectionHeader
      :eyebrow="t('contact.eyebrow')"
      :title="t('contact.title')"
      :subtitle="t('contact.subtitle')"
    />

    <div class="contact-container always-glow">
      <div class="contact-grid">
        <div class="contact-info">
          
          <div class="info-item">
            <i class="fas fa-envelope-open-text"></i>
            <div class="text-group">
              <h4>{{ t('contact.email') }}</h4>
              <p class="email-text">wcruzhernandez59@gmail.com</p> 
            </div>
          </div>

          <div class="info-item">
            <i class="fas fa-map-marker-alt"></i>
            <div class="text-group">
              <h4>{{ t('contact.location') }}</h4>
              <p>{{ t('contact.locationValue') }}</p> 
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
              <input v-model="form.name" type="text" :placeholder="t('contact.name')" required />
            </div>
            <div class="input-group">
              <input v-model="form.email" type="email" :placeholder="t('contact.emailField')" required />
            </div>
            <div class="input-group">
              <input v-model="form.subject" type="text" :placeholder="t('contact.subject')" required />
            </div>
            <div class="input-group">
              <textarea v-model="form.message" rows="5" :placeholder="t('contact.message')" required></textarea>
            </div>

            <button type="submit" class="cv-btn cv-btn-primary" :disabled="loading">
              <span v-if="!loading"> {{ t('contact.send') }} <i class="fas fa-paper-plane"></i></span>
              <span v-else>{{ t('contact.sending') }} <i class="fas fa-spinner fa-spin"></i></span>
            </button>

            <p v-if="statusType" :class="['status-note', statusType]">{{ t(`contact.${statusType}`) }}</p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '../base/SectionHeader.vue'
import { reactive, ref } from 'vue'
import emailjs from '@emailjs/browser'
import { useLocale } from '../../composables/useLocale'
import { SECTIONS } from '../../config/sections'

const emptyForm = () => ({ name: '', email: '', subject: '', message: '' })

const form = reactive(emptyForm())
const loading = ref(false)
const { t } = useLocale()
const statusType = ref<'' | 'success' | 'error'>('')

const handleSend = async () => {
  loading.value = true
  statusType.value = ''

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

    statusType.value = 'success'
    Object.assign(form, emptyForm())
  } catch (error) {
    statusType.value = 'error'
    console.error('EmailJS Error:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped src="./Contact.css"></style>
