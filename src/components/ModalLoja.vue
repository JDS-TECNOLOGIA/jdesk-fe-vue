<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div class="bg-white rounded-xl shadow-lg w-full max-w-lg p-8 relative overflow-y-auto max-h-[90vh]">
      <button class="absolute top-4 right-4 text-gray-400 hover:text-fuchsia-600 text-xl" @click="onClose">
        <i class="fas fa-times"></i>
      </button>
      <div class="text-center mb-6">
        <img src="@/assets/img/encanta.png" alt="Encanta Logo" class="mx-auto w-20 mb-2" />
        <h2 class="text-2xl font-bold text-fuchsia-600">{{ title || 'Nova Loja' }}</h2>
      </div>
      <form @submit.prevent="onSubmit" autocomplete="off">
        <input v-model="form.nome" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Nome da Loja" required />
        <input v-model="form.cnpj" type="text" maxlength="18" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="CNPJ" required  @input="form.cnpj = formatCNPJ(form.cnpj)"/>
        <input v-model="form.cep" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="CEP" @blur="onCepChange" @input="form.cep = formatCEP(form.cep)"/>
        <input v-model="form.logradouro" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Logradouro" />
        <input v-model="form.numero" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Número" />
        <input v-model="form.complemento" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Complemento" />
        <input v-model="form.bairro" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Bairro" />
        <select v-model="form.estado" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required>
          <option value="" disabled selected>Selecione um estado</option>
          <option v-for="uf in ufs" :key="uf" :value="uf">{{ uf }}</option>
        </select>
        <input v-model="form.cidade" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Cidade" />
        <input v-model="form.email" type="email" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Email" required />
        <input v-model="form.telefone" type="text" maxlength="15" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Telefone" @input="form.telefone = formatCelular(form.telefone)" />
        <button type="submit" class="btn-gradient w-full py-2 rounded-lg font-semibold transition">
          <i :class="(submitIcon || 'fas fa-store') + ' mr-2'"></i>
          {{ submitLabel || 'Criar Loja' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { createLoja } from '@/api/loja'
import { formatCEP, formatCelular, formatCNPJ } from '@/utils/utils'


const props = defineProps<{
  show: boolean
  form: any
  title?: string
  submitLabel?: string
  submitIcon?: string
}>()
const emit = defineEmits(['close', 'submit', 'cep-change'])

const ufs = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

function onClose() {
  emit('close')
}
async function onSubmit() {
  const payload = {
    nome: props.form.nome,
    cnpj: props.form.cnpj,
    endereco: props.form.logradouro, // logradouro vira endereco
    complemento: props.form.complemento,
    cidade: props.form.cidade,
    email: props.form.email,
    telefone: props.form.telefone,
    estado: props.form.estado,
    cep: props.form.cep
    // NÃO envie bairro ou numero, pois não existem no model
  }
  emit('submit', payload)
  await createLoja(payload)
}
function onCepChange() {
  emit('cep-change')
}
</script>