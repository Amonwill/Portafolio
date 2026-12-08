/**
 * SEO y vistas previas para redes sociales.
 *
 * LinkedIn, WhatsApp, Facebook o X no ejecutan JavaScript: leen solo el HTML.
 * Por eso, al compilar (`npm run build`), este plugin:
 *   1. Consulta Sanity (autor y proyectos).
 *   2. Escribe en index.html el título, la descripción y las etiquetas Open Graph del sitio.
 *   3. Crea dist/projects/<slug>/index.html por proyecto, con su título, descripción e imagen.
 *      Es la misma app; solo cambian las etiquetas, y al abrirse muestra ese proyecto.
 *   4. Genera sitemap.xml y robots.txt.
 * Si Sanity no responde, el build sigue con etiquetas genéricas y avisa en la consola.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import type { Plugin } from 'vite'
import { assignSlugs } from '../src/utils/projectSlugs'

interface Options {
  siteUrl: string
  projectId?: string
  dataset: string
}

interface AuthorData {
  name?: string
  role?: string
  bio?: string
  photo?: SanityImageSource
}

interface ProjectData {
  title: string
  slug?: { current?: string }
  desc?: string
  detailedDesc?: string
  image?: SanityImageSource
}

interface PageMeta {
  title: string
  description: string
  url: string
  image?: string
  imageAlt?: string
}

const DEFAULT_NAME = 'William Cruz Hernandez'
const DEFAULT_DESCRIPTION =
  'Portfolio of William Cruz Hernandez, Data Analyst and Web Developer: projects, technologies and certifications.'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** Primer párrafo, en una línea y como máximo ~160 caracteres (lo que muestran Google y las redes). */
const summarize = (text?: string, max = 160) => {
  const first = (text ?? '').replace(/\r\n?/g, '\n').split(/\n+/).map((p) => p.trim()).find(Boolean) ?? ''
  if (first.length <= max) return first
  return first.slice(0, max - 1).replace(/\s+\S*$/, '') + '…'
}

export function renderMeta(meta: PageMeta): string {
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<link rel="canonical" href="${meta.url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${DEFAULT_NAME}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${meta.url}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="es_MX" />`,
    `<meta name="twitter:card" content="${meta.image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
  ]
  if (meta.image) {
    tags.push(
      `<meta property="og:image" content="${escapeHtml(meta.image)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeHtml(meta.imageAlt ?? meta.title)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`,
    )
  }
  return tags.map((t) => `    ${t}`).join('\n')
}

const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/

const injectMeta = (html: string, meta: PageMeta) => {
  if (!SEO_BLOCK.test(html)) throw new Error('[seo] index.html no tiene el bloque <!-- seo:start --> … <!-- seo:end -->')
  return html.replace(SEO_BLOCK, `<!-- seo:start -->\n${renderMeta(meta)}\n    <!-- seo:end -->`)
}

async function fetchContent(projectId: string, dataset: string) {
  const query = `{
    "author": *[_type == "author"][0]{ name, role, bio, photo },
    "projects": *[_type == "projects"] | order(_createdAt desc) { title, slug, desc, detailedDesc, image }
  }`
  const url = `https://${projectId}.apicdn.sanity.io/v2024-03-01/data/query/${dataset}?query=${encodeURIComponent(query)}`
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`Sanity respondió ${response.status}`)
  const { result } = (await response.json()) as { result: { author: AuthorData | null; projects: ProjectData[] } }
  return result
}

export function seoPlugin({ siteUrl, projectId, dataset }: Options): Plugin {
  const site = siteUrl.replace(/\/+$/, '')
  const images = projectId ? createImageUrlBuilder({ projectId, dataset }) : null
  const ogImage = (source?: SanityImageSource) =>
    source && images ? images.image(source).width(1200).height(630).fit('crop').auto('format').url() : undefined

  let isBuild = false
  let author: AuthorData | null = null
  let projects: ProjectData[] = []

  const homeMeta = (): PageMeta => {
    const name = author?.name || DEFAULT_NAME
    return {
      title: `${name} · Portfolio`,
      description: summarize(author?.bio) || DEFAULT_DESCRIPTION,
      url: `${site}/`,
      image: ogImage(author?.photo) ?? `${site}/android-chrome-512x512.png`,
      imageAlt: name,
    }
  }

  return {
    name: 'portfolio-seo',

    configResolved(config) {
      isBuild = config.command === 'build'
    },

    async buildStart() {
      if (!isBuild) return // en desarrollo no se consulta Sanity: etiquetas genéricas
      if (!projectId) {
        this.warn('[seo] Falta VITE_SANITY_PROJECT_ID: se usan etiquetas genéricas y no se crean páginas por proyecto.')
        return
      }
      try {
        const content = await fetchContent(projectId, dataset)
        author = content.author
        projects = content.projects ?? []
      } catch (error) {
        this.warn(`[seo] No se pudo leer Sanity (${(error as Error).message}). Se usan etiquetas genéricas.`)
      }
    },

    // Portada: en desarrollo y en el build.
    transformIndexHtml: (html) => injectMeta(html, homeMeta()),

    // Al terminar el build: páginas por proyecto, sitemap y robots.
    writeBundle(options) {
      const dir = options.dir ?? 'dist'
      const index = readFileSync(join(dir, 'index.html'), 'utf-8')
      const name = author?.name || DEFAULT_NAME
      const slugs = assignSlugs(projects)
      const urls = [`${site}/`]

      projects.forEach((project, i) => {
        const url = `${site}/projects/${slugs[i]}`
        const html = injectMeta(index, {
          title: `${project.title} · ${name}`,
          description: summarize(project.desc || project.detailedDesc) || homeMeta().description,
          url,
          image: ogImage(project.image) ?? homeMeta().image,
          imageAlt: project.title,
        })
        // Se escribe como projects/<slug>.html (Netlify lo sirve en /projects/<slug> sin redirigir)
        // y como projects/<slug>/index.html (por si se visita con barra final o en otro hosting).
        const pageDir = join(dir, 'projects', slugs[i])
        mkdirSync(pageDir, { recursive: true })
        writeFileSync(join(dir, 'projects', `${slugs[i]}.html`), html)
        writeFileSync(join(pageDir, 'index.html'), html)
        urls.push(url)
      })

      const today = new Date().toISOString().slice(0, 10)
      writeFileSync(
        join(dir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
          `\n</urlset>\n`,
      )
      writeFileSync(join(dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)

      console.log(`[seo] ${projects.length} página(s) de proyecto, sitemap.xml y robots.txt generados.`)
    },
  }
}
