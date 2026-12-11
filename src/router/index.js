import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/discs',
      name: 'discs',
      component: () => import('../views/DiscsView.vue'),
    },
    {
      path: '/info',
      name: 'info',
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
