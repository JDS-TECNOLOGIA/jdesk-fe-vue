<script setup lang="ts">
import { ref } from 'vue'
import TecnicoCard from '@/components/TecnicoCard.vue'
import ModalTecnico from '@/components/ModalTecnico.vue' // ajuste o path conforme real

interface Tecnico {
  id: number
  nome: string
  email: string
  especialidade: string
}

const tecnicos = ref<Tecnico[]>([])

const showModal = ref(false)
const tecnicoSelecionado = ref<Tecnico | null>(null)

const abrirModal = (tecnico?: Tecnico) => {
  tecnicoSelecionado.value = tecnico ?? null
  showModal.value = true
}

const fecharModal = () => {
  showModal.value = false
  tecnicoSelecionado.value = null
}

const deletarTecnico = (id: number) => {
  tecnicos.value = tecnicos.value.filter(t => t.id !== id)
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-gray-800 mb-4">Técnicos</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <TecnicoCard
        v-for="tecnico in tecnicos"
        :key="tecnico.id"
        :tecnico="tecnico"
        @editar="abrirModal"
        @deletar="deletarTecnico"
      />
    </div>

    <!-- Botão flutuante -->
    <button
      @click="abrirModal()"
      class="fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-pink-500 transition"
    >
      <i class="fas fa-plus text-xl"></i>
    </button>

    <!-- Modal para adicionar/editar técnico -->
    <ModalTecnico v-if="showModal" :tecnico="tecnicoSelecionado" @close="fecharModal" />
  </div>
</template>
