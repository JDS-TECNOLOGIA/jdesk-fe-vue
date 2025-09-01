<script setup lang="ts">
import ChamadoCard from '../components/ChamadoCard.vue'
import { ref, onMounted } from 'vue'
import { fetchChamados, aceitarChamado, rejeitarChamado } from '../../api/chamados'

const chamados = ref<any[]>([])

async function carregarChamados() {
  const apiChamados = await fetchChamados()
  console.log('Chamados carregados:', apiChamados);
  chamados.value = apiChamados.map((c: any) => ({
    id: c.id,
    titulo: c.tipo_atendimento?.descricao || 'Chamado',
    cliente: c.nome_cliente,
    endereco: `${c.rua_cliente}, ${c.numero_cliente} - ${c.bairro_cliente}, ${c.cidade_cliente}/${c.estado_cliente}`,
    telefone: c.telefone || '-',
    distancia: c.distancia || '-- km',
    status: c.status, // <-- mantenha como número!
    observacao: c.observacao || ''
  }))
}
onMounted(carregarChamados)

async function aceitar(id: number) {
  if (confirm('Deseja aceitar este chamado?')) {
    try {
      await aceitarChamado(id)
      alert('Chamado aceito com sucesso!')
      carregarChamados()
    } catch {
      alert('Erro ao aceitar chamado.')
    }
  }
}

async function recusar(id: number) {
  if (confirm('Deseja recusar este chamado?')) {
    try {
      await rejeitarChamado(id)
      alert('Chamado recusado com sucesso!')
      carregarChamados()
    } catch {
      alert('Erro ao recusar chamado.')
    }
  }
}
</script>

<template>
  <main class="p-6">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Chamados Disponíveis</h1>
    <p class="text-sm text-gray-600 mb-4">Selecione os chamados que deseja aceitar</p>

    <div v-if="chamados.length === 0" class="text-center text-gray-400 py-12">
      Nenhum chamado disponível.<br>
      <pre class="text-xs text-left mt-4 bg-gray-100 p-2 rounded">{{ chamados }}</pre>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <ChamadoCard
        v-for="c in chamados"
        :key="c.id"
        :chamado="c"
        @aceitar="aceitar(c.id)"
        @recusar="recusar(c.id)"
      />
    </div>
  </main>
</template>
