import { ref } from 'vue'
import { fetchAuthor } from '../lib/queries'
import type { Author } from '../types/sanity'

// Estado compartido a nivel de módulo: Home y AboutMe usan el mismo autor
// y la petición a Sanity se hace una sola vez.
const author = ref<Author | null>(null)
const loading = ref(true)
let request: Promise<void> | null = null

export function useAuthor() {
  if (!request) {
    request = fetchAuthor()
      .then((data) => {
        author.value = data
      })
      .catch((error) => {
        console.error('Error al cargar el autor desde Sanity:', error)
      })
      .finally(() => {
        loading.value = false
      })
  }

  return { author, loading }
}
