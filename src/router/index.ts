import { createRouter, createWebHistory, type RouteComponent } from 'vue-router'

// El sitio es una sola página: el router no cambia de vista, solo guarda en la URL
// qué proyecto está abierto, para que /projects/<slug> se pueda compartir.
// Home se monta siempre desde App.vue; Projects.vue lee la ruta y abre el modal.
const Empty: RouteComponent = { render: () => null }

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Empty },
    { path: '/projects/:slug', name: 'project', component: Empty },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  // El scroll lo maneja la propia página (navbar, modal): abrir o cerrar un proyecto no debe moverla.
  scrollBehavior: () => false,
})
