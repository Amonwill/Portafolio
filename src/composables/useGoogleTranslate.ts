import { ref } from 'vue'

// Aislado aquí para poder sustituirlo más adelante por vue-i18n sin tocar el Navbar.

type Lang = 'en' | 'es'

const COOKIE = 'googtrans'
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365
const SCRIPT_ID = 'google_translate_script'

declare global {
  interface Window {
    googleTranslateElementInit?: () => void
    google?: {
      translate: {
        TranslateElement: new (
          options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
          elementId: string,
        ) => unknown
      }
    }
  }
}

const getCookie = (name: string): string | null => {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'))
  return match ? decodeURIComponent(match[1]) : null
}

const writeCookie = (value: string | null) => {
  const host = window.location.hostname
  const maxAge = value === null ? 0 : ONE_YEAR_SECONDS
  const attrs = `path=/; max-age=${maxAge};`
  const cookieValue = value ?? ''

  document.cookie = `${COOKIE}=${cookieValue}; ${attrs}`
  if (host && host !== 'localhost') {
    document.cookie = `${COOKIE}=${cookieValue}; ${attrs} domain=${host};`
    document.cookie = `${COOKIE}=${cookieValue}; ${attrs} domain=.${host};`
  }
}

const loadScript = (elementId: string) => {
  if (document.getElementById(SCRIPT_ID)) return

  window.googleTranslateElementInit = () => {
    if (!window.google) return
    new window.google.translate.TranslateElement(
      { pageLanguage: 'en', includedLanguages: 'es', autoDisplay: false },
      elementId,
    )
  }

  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
  document.body.appendChild(script)
}

export function useGoogleTranslate(elementId = 'google_translate_element') {
  const currentLang = ref<Lang>('en')

  const init = () => {
    const cookieValue = getCookie(COOKIE)
    currentLang.value = cookieValue?.endsWith('/es') ? 'es' : 'en'
    loadScript(elementId)
  }

  const toggleLanguage = () => {
    writeCookie(currentLang.value === 'en' ? '/en/es' : null)
    window.location.reload()
  }

  return { currentLang, init, toggleLanguage }
}
