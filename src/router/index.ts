import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Login.vue'
import Dashboard from '../pages/Dashboard.vue'
import tecnicoRoutes from '../tecnico/tecnico-router'

// Rotas principais
const routes = [
  { path: '/', component: Login },
  { path: '/dashboard', component: Dashboard },
  ...tecnicoRoutes // importa as rotas do técnico
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router