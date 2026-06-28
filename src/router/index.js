import { createRouter, createWebHistory } from 'vue-router'

// rutas: cada una carga su vista y la navbar (con carga diferida)
const routes = [
  {
    path: '/',
    components: {
      default: () => import('@/views/HomeView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
  {
    path: '/explorar',
    components: {
      default: () => import('@/views/ExplorarView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
  {
    path: '/detalle/:id',
    components: {
      default: () => import('@/views/DetalleView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
  {
    path: '/favoritos',
    components: {
      default: () => import('@/views/FavoritoView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
  // al cambiar de pagina vuelve arriba de todo
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
