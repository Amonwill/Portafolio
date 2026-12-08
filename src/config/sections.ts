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

// labelKey apunta a los textos en src/i18n/locales/*.json
export const NAV_ITEMS: { id: SectionId; labelKey: string }[] = [
  { id: SECTIONS.home, labelKey: 'nav.home' },
  { id: SECTIONS.about, labelKey: 'nav.about' },
  { id: SECTIONS.projects, labelKey: 'nav.projects' },
  { id: SECTIONS.technologies, labelKey: 'nav.technologies' },
  { id: SECTIONS.certificates, labelKey: 'nav.certificates' },
  { id: SECTIONS.contact, labelKey: 'nav.contact' },
]
