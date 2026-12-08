import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { seoPlugin } from './build/seo'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [
      vue(),
      // Título, descripción, Open Graph, páginas por proyecto, sitemap y robots (ver build/seo.ts).
      seoPlugin({
        siteUrl: env.VITE_SITE_URL || 'https://amonwillportafolio.netlify.app',
        projectId: env.VITE_SANITY_PROJECT_ID,
        dataset: env.VITE_SANITY_DATASET || 'production',
      }),
    ],
    base: '/',
    // Opciones de compilación de vue-i18n: solo Composition API y sin devtools en producción.
    define: {
      __VUE_I18N_FULL_INSTALL__: true,
      __VUE_I18N_LEGACY_API__: false,
      __INTLIFY_PROD_DEVTOOLS__: false,
    },
  }
})
