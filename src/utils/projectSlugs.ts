import { slugify } from './slug'

interface Sluggable {
  title: string
  slug?: { current?: string }
}

/**
 * Slug de cada proyecto, en el mismo orden que la lista recibida:
 * el de Sanity si existe; si no, generado del título. Si dos coinciden, añade -2, -3…
 * Lo usan el sitio (Projects.vue) y el build (build/seo.ts), así que ambos generan las mismas URLs.
 */
export function assignSlugs(projects: readonly Sluggable[]): string[] {
  const used = new Set<string>()
  return projects.map((p) => {
    const base = p.slug?.current || slugify(p.title) || 'project'
    let slug = base
    for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`
    used.add(slug)
    return slug
  })
}
