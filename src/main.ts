import { createApp } from 'vue'
import { i18n, syncDocument } from './i18n'
import { router } from './router'
// Orden de estilos (importa para la cascada):
// 1) base heredada → 2) componentes (vía App) → 3) estilos globales del sitio → 4) íconos.
import './styles/base.css'
import App from './App.vue'
import './styles/index.css'
import '@fortawesome/fontawesome-free/css/all.css'

createApp(App).use(i18n).use(router).mount('#app')
syncDocument()
