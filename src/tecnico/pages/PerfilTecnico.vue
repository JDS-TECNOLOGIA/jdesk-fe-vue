<template>
  <div class="w-full max-w-2xl mx-auto mt-10 px-2 md:px-0">
    <div class="bg-white rounded-xl shadow p-10 flex flex-col items-center">
      <div class="w-24 h-24 rounded-full bg-fuchsia-50 flex items-center justify-center overflow-hidden border-2 border-fuchsia-200 mb-4">
        <img v-if="tecnico.preview" :src="tecnico.preview" alt="Foto do Técnico" class="object-cover w-full h-full" />
        <span v-else class="fa-solid fa-user text-4xl text-fuchsia-300"></span>
      </div>
      <h2 class="text-2xl font-bold text-fuchsia-600 mb-1">{{ tecnico.nome }}</h2>
      <p class="text-gray-500 mb-2">{{ tecnico.email }}</p>
      <p class="text-gray-400 text-sm mb-4">{{ tecnico.cidade }}, {{ tecnico.estado }}</p>
      <div class="w-full flex flex-col gap-2 mb-4">
        <div class="flex items-center gap-2 text-gray-700"><i class="fas fa-phone"></i> {{ tecnico.telefone }}</div>
        <div class="flex items-center gap-2 text-gray-700"><i class="fas fa-id-card"></i> {{ tecnico.cpf }}</div>
        <div class="flex items-center gap-2 text-gray-700"><i class="fas fa-map-marker-alt"></i> {{ tecnico.logradouro }}, {{ tecnico.numero }}{{ tecnico.complemento ? ', ' + tecnico.complemento : '' }} - {{ tecnico.bairro }}</div>
        <div class="flex items-center gap-2 text-gray-700"><i class="fas fa-mail-bulk"></i> CEP: {{ tecnico.cep }}</div>
      </div>
      <button class="btn-gradient px-6 py-2 rounded-lg font-semibold" @click="showModal = true">
        <i class="fas fa-edit mr-2"></i>Editar Perfil
      </button>
    </div>
    <ModalTecnico
      :show="showModal"
      :form="tecnico"
      title="Editar Técnico"
      submit-label="Salvar Alterações"
      submit-icon="fas fa-save"
      @close="showModal = false"
      @submit="onSubmit"
      @foto-change="onFotoChange"
      @cep-change="onCepChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ModalTecnico from '../components/ModalTecnico.vue'

// Mock do técnico logado
const tecnico = ref({
  nome: 'João Silva',
  email: 'joao.silva@exemplo.com',
  telefone: '(11) 99999-8888',
  cpf: '123.456.789-00',
  logradouro: 'Rua das Flores',
  numero: '123',
  complemento: '',
  bairro: 'Jardins',
  cidade: 'São Paulo',
  estado: 'SP',
  cep: '01234-567',
  termos: true,
  preview: '',
  password: '',
  confirmPassword: ''
})

const showModal = ref(false)

function onSubmit(payload: any) {
  Object.assign(tecnico.value, payload)
  showModal.value = false
}
function onFotoChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = ev => {
      tecnico.value.preview = ev.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}
function onCepChange() {
  // Aqui você pode integrar busca de endereço pelo CEP
}
</script>

<style scoped>
.btn-gradient {
  background: linear-gradient(90deg, #a21caf 0%, #f472b6 100%);
  color: #fff;
  transition: background 0.2s;
}
.btn-gradient:hover {
  background: linear-gradient(90deg, #f472b6 0%, #a21caf 100%);
}
</style>
