import type { SanityImageSource } from '@sanity/image-url'

/** Referencia a un archivo subido a Sanity (CVs, PDFs). */
export interface SanityFileRef {
  asset?: { _ref?: string }
}

export interface Author {
  name?: string
  role?: string
  bio?: string
  role_es?: string
  bio_es?: string
  /** Texto plano o Portable Text, según cómo se haya capturado en el Studio. */
  detailedBio?: string | PortableTextBlock[]
  detailedBio_es?: string | PortableTextBlock[]
  photo?: SanityImageSource
  linkedin?: string
  github?: string
  email?: string
  cvEn?: SanityFileRef
  cvEs?: SanityFileRef
}

export interface PortableTextBlock {
  children?: { text?: string }[]
}

export type TechIconType = 'Image' | 'FontAwesome' | 'Emoji'

export interface Tech {
  name: string
  iconType?: TechIconType
  iconClass?: string
  emoji?: string
  image?: SanityImageSource
  color?: string
}

export type ProjectType = 'web' | 'data-science' | 'mobile'

export interface Project {
  title: string
  desc?: string
  desc_es?: string
  detailedDesc?: string
  detailedDesc_es?: string
  status?: string
  projectType?: ProjectType
  github?: string
  liveUrl?: string
  image?: SanityImageSource
  gallery?: SanityImageSource[]
  slug?: { current: string }
  tech?: Tech[]
}

export interface Skill {
  _id: string
  name: string
  category: string
  icon: SanityImageSource
}

export interface Certification {
  _id: string
  _createdAt?: string
  title: string
  kind: 'badge' | 'certificate'
  area?: string
  year?: string | number
  description?: string
  description_es?: string
  credlyUrl?: string
  badgeImage?: SanityImageSource
  badgeAspectRatio?: number
  certificateImage?: SanityImageSource
  certificatePdf?: { asset?: { url: string; originalFilename?: string } }
}
