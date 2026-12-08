import { createClient } from '@sanity/client'
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'

if (!projectId) {
  throw new Error(
    'Falta VITE_SANITY_PROJECT_ID. Copia .env.example a .env y completa los valores.',
  )
}

export const client = createClient({
  projectId,
  dataset,
  useCdn: true,
  apiVersion: '2024-03-01',
})

const builder = createImageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

/** Convierte una referencia de archivo (`file-<id>-<ext>`) en su URL pública del CDN. */
export function getFileUrl(ref: string): string {
  const [, id, extension] = ref.split('-')
  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${extension}`
}
