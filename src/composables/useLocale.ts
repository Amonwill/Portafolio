import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale, toKey, type Locale } from '../i18n'

/**
 * Acceso al idioma actual con utilidades para contenido del CMS.
 * - `label(grupo, valor)`: traduce valores fijos de Sanity (áreas, categorías, estados);
 *   si no hay traducción, devuelve el valor tal cual.
 * - `localized(doc, campo)`: en español usa `campo_es` si existe; si no, el campo en inglés.
 */
export function useLocale() {
  const { t, te, locale } = useI18n()
  const current = computed(() => locale.value as Locale)

  const toggleLocale = () => setLocale(current.value === 'en' ? 'es' : 'en')

  const label = (group: string, value?: string) => {
    if (!value) return ''
    const key = `${group}.${toKey(value)}`
    return te(key) ? t(key) : value
  }

  function localized<T extends object, K extends keyof T & string>(doc: T | null | undefined, field: K) {
    if (!doc) return undefined
    if (current.value === 'es') {
      const es = (doc as Record<string, unknown>)[`${field}_es`]
      if (typeof es === 'string' ? es.trim() : es) return es as T[K]
    }
    return doc[field]
  }

  return { t, locale: current, toggleLocale, label, localized }
}
