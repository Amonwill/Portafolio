import { client } from './sanity'
import type { Author, Certification, Project, Skill } from '../types/sanity'

// Todas las consultas GROQ del sitio viven aquí, para no repartirlas entre componentes.
// Los campos *_es son la versión en español (opcional); ver composables/useLocale.ts.

export const fetchAuthor = () =>
  client.fetch<Author | null>(`*[_type == "author"][0]{
    name, role, role_es, bio, bio_es, detailedBio, detailedBio_es, photo, linkedin, github, email, cvEn, cvEs
  }`)

export const fetchProjects = () =>
  client.fetch<Project[]>(`*[_type == "projects"] | order(_createdAt desc) {
    title, desc, desc_es, detailedDesc, detailedDesc_es, status, projectType,
    github, liveUrl, image, gallery, slug,
    tech[]{ name, iconType, iconClass, emoji, image, color }
  }`)

export const fetchSkills = () =>
  client.fetch<Skill[]>(`*[_type == "habilidades"]{ _id, name, category, icon }`)

export const fetchCertifications = () =>
  client.fetch<Certification[]>(`*[_type == "certification"] | order(_createdAt desc) {
    _id, _createdAt, title, kind, area, year, description, description_es, credlyUrl,
    badgeImage,
    "badgeAspectRatio": badgeImage.asset->metadata.dimensions.aspectRatio,
    certificateImage,
    certificatePdf{ asset->{ url, originalFilename } }
  }`)
