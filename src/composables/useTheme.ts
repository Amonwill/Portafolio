import { ref } from 'vue'

const STORAGE_KEY = 'theme'
const isDark = ref(false)

const readSaved = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

const apply = (dark: boolean) => {
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    /* almacenamiento no disponible: el tema simplemente no se recuerda */
  }
  isDark.value = dark
}

export function useTheme() {
  const init = () => {
    const saved = readSaved()
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    apply(saved === 'dark' || (!saved && prefersDark))
  }

  const toggleTheme = () => apply(!isDark.value)

  return { isDark, init, toggleTheme }
}
