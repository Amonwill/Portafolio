import type { ProjectType } from '../../types/sanity'

/** Etiquetas visibles de cada tipo de proyecto (antes duplicadas en Projects y ProjectModal). */
export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  web: 'Web',
  'data-science': 'Data Science',
  mobile: 'Mobile App',
}
