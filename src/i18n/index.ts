import { createI18n } from 'vue-i18n'
import { slugify } from '../utils/slug'
import en from './locales/en.json'
import es from './locales/es.json'

export type Locale = 'en' | 'es'
export type MessageSchema = typeof en

export const SUPPORTED_LOCALES: Locale[] = ['en', 'es']
const STORAGE_KEY = 'lang'

const isLocale = (value: unknown): value is Locale =>
  SUPPORTED_LOCALES.includes(value as Locale)

/** Idioma inicial: el guardado, si no el del navegador, si no inglés. */
function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLocale(saved)) return saved
  } catch {
    /* almacenamiento no disponible */
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'en',
  messages: { en, es },
})

/** Cambia el idioma, lo recuerda y actualiza <html lang> y el título de la pestaña. */
export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    /* almacenamiento no disponible */
  }
  syncDocument()
}

export function syncDocument() {
  document.documentElement.lang = i18n.global.locale.value
  document.title = i18n.global.t('meta.title')
}

/** Convierte un valor del CMS ("Cloud & DevOps") en la clave usada en los JSON ("cloud-devops"). */
export const toKey = slugify
