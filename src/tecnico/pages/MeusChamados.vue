<template>
  <div>
    <!-- Cards informativos -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-xl shadow p-4 flex flex-col items-center">
        <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
          <i class="fas fa-tasks text-fuchsia-500 text-base bg-fuchsia-100 p-1 rounded-md"></i>
          Total de Chamados
        </div>
        <div class="text-2xl font-bold text-gray-800 mt-1">{{ chamados.length }}</div>
      </div>
      <div class="bg-white rounded-xl shadow p-4 flex flex-col items-center">
        <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
          <i class="fas fa-folder-open text-blue-500 text-base bg-blue-100 p-1 rounded-md"></i>
          Chamados Abertos
        </div>
        <div class="text-2xl font-bold text-gray-800 mt-1">{{ chamados.filter(c => c.status === 0).length }}</div>
      </div>
      <div class="bg-white rounded-xl shadow p-4 flex flex-col items-center">
        <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
          <i class="fas fa-check-circle text-green-500 text-base bg-green-100 p-1 rounded-md"></i>
          Chamados Fechados
        </div>
        <div class="text-2xl font-bold text-gray-800 mt-1">{{ chamados.filter(c => c.status === 1).length }}</div>
      </div>
      <div class="bg-white rounded-xl shadow p-4 flex flex-col items-center">
        <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
          <i class="fas fa-clock text-yellow-500 text-base bg-yellow-100 p-1 rounded-md"></i>
          Em Andamento
        </div>
        <div class="text-2xl font-bold text-gray-800 mt-1">{{ chamados.filter(c => c.status === 4).length }}</div>
      </div>
    </div>
    <!-- Filtros -->
    <div class="flex flex-wrap gap-4 mb-6 items-end">
      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-1">Status</label>
        <select class="rounded-lg border-gray-200 px-3 py-2 focus:ring-fuchsia-100 focus:border-fuchsia-500" v-model="filtroStatus">
          <option value="">Todos</option>
          <option value="aberto">Aberto</option>
          <option value="andamento">Em Andamento</option>
          <option value="fechado">Fechado</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-1">Data</label>
        <input type="date" class="rounded-lg border-gray-200 px-3 py-2 focus:ring-fuchsia-100 focus:border-fuchsia-500" v-model="filtroData" />
      </div>
      <button class="ml-auto btn-gradient px-4 py-2 rounded-lg font-semibold flex items-center gap-2" @click="limparFiltros">
        <i class="fas fa-times"></i> Limpar Filtros
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <ChamadoTecnicoCard
        v-for="c in filtrarChamados()"
        :key="c.id"
        :chamado="c"
        @iniciar="iniciarServico"
        @pausar="pausarServico"
        @finalizar="finalizarServico"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ChamadoTecnicoCard from '../components/ChamadoTecnicoCard.vue'
import { fetchChamadosHome, updateChamado, createLocalizacao } from '@/api/chamados'

const chamados = ref<any[]>([])
const filtroStatus = ref('')
const filtroData = ref('')
let localizacaoInterval: any = null

async function carregarChamados() {
  const token = localStorage.getItem('accessToken')
  const apiChamados = await fetchChamadosHome(token)
  chamados.value = apiChamados.map((c: any) => ({
    id: c.id,
    titulo: c.tipo_atendimento?.descricao || 'Chamado',
    cliente: c.nome_cliente,
    endereco: `${c.rua_cliente}, ${c.numero_cliente} - ${c.bairro_cliente}, ${c.cidade_cliente}/${c.estado_cliente}`,
    telefone: c.telefone || '-',
    distancia: c.distancia || '-- km',
    status: c.status,
    observacao: c.observacao || ''
  }))
}
onMounted(carregarChamados)

function filtrarChamados() {
  return chamados.value.filter(c => {
    const statusOk = !filtroStatus.value || (
      filtroStatus.value === 'aberto' && c.status === 0 ||
      filtroStatus.value === 'andamento' && c.status === 4 ||
      filtroStatus.value === 'fechado' && c.status === 1
    )
    // Filtro por data pode ser adicionado aqui
    return statusOk
  })
}

// Ações
async function iniciarServico(id: number) {
  // Pede permissão e pega localização
  if (!navigator.geolocation) {
    alert('Seu navegador não suporta geolocalização.')
    return
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      // Se autorizado, inicia o chamado e começa a enviar localização
      await updateChamado(id, { horario_inicio: new Date().toISOString(), status: 4 })
      await enviarLocalizacao(id, position.coords.latitude, position.coords.longitude)
      // Intervalo para enviar localização a cada minuto
      if (localizacaoInterval) clearInterval(localizacaoInterval)
      localizacaoInterval = setInterval(() => {
        navigator.geolocation.getCurrentPosition(
          pos => enviarLocalizacao(id, pos.coords.latitude, pos.coords.longitude),
          err => console.warn('Erro ao obter localização:', err)
        )
      }, 60000) // 1 minuto
      carregarChamados()
    },
    (error) => {
      alert('Você precisa autorizar o acesso à localização para iniciar o chamado.')
    }
  )
}

async function enviarLocalizacao(chamadoId: number, lat: number, lng: number) {
  try {
    await createLocalizacao({
      chamado: chamadoId,
      latitude: lat,
      longitude: lng
    })
  } catch (e) {
    console.warn('Erro ao enviar localização:', e)
  }
}

async function pausarServico(id: number) {
  await updateChamado(id, { status: 2 })
  if (localizacaoInterval) clearInterval(localizacaoInterval)
  carregarChamados()
}
async function finalizarServico(id: number) {
  if (confirm(`Finalizar o serviço #${id}?`)) {
    await updateChamado(id, { horario_fim: new Date().toISOString(), status: 1 })
    if (localizacaoInterval) clearInterval(localizacaoInterval)
    carregarChamados()
  }
}
function limparFiltros() {
  filtroStatus.value = ''
  filtroData.value = ''
}
</script>

<style scoped>
.card-hover {
  transition: all 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}
.timer-pulse {
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
</style>
