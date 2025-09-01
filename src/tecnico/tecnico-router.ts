import ChamadosDisponiveis from './pages/ChamadosDisponiveis.vue'
import PerfilTecnico from './pages/PerfilTecnico.vue'

import LayoutTecnico from './LayoutTecnico.vue'

const tecnicoRoutes = [
  {
    path: '/tecnico',
    component: LayoutTecnico,
    children: [
      {
        path: '',
        name: 'ChamadosDisponiveis',
        component: ChamadosDisponiveis
      },
      {
        path: 'meus-chamados',
        name: 'MeusChamados',
        component: () => import('@/tecnico/pages/MeusChamados.vue')
      },
      {
        path: 'perfil',
        name: 'PerfilTecnico',
        component: PerfilTecnico
      }
      // outras rotas futuras
    ]
  }
]

export default tecnicoRoutes
