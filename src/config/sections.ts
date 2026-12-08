// Fuente única de los ids de sección: la usan el Navbar (enlaces + scroll spy)
// y cada componente de sección para su atributo `id`.
export const SECTIONS = {
  home: 'home',
  about: 'aboutme',
  projects: 'projects',
  technologies: 'technology',
  certificates: 'certificates',
  contact: 'contact',
} as const

export type SectionId = (typeof SECTIONS)[keyof typeof SECTIONS]

export const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: SECTIONS.home, label: 'Home' },
  { id: SECTIONS.about, label: 'About Me' },
  { id: SECTIONS.projects, label: 'Projects' },
  { id: SECTIONS.technologies, label: 'Technologies' },
  { id: SECTIONS.certificates, label: 'Certificates' },
  { id: SECTIONS.contact, label: 'Contact' },
]
