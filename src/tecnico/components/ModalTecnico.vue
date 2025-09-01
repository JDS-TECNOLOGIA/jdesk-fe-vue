<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div class="bg-white rounded-xl shadow-lg w-full max-w-lg p-8 relative overflow-y-auto max-h-[90vh]">
      <button class="absolute top-4 right-4 text-gray-400 hover:text-fuchsia-600 text-xl" @click="onClose">
        <i class="fas fa-times"></i>
      </button>
      <div class="text-center mb-6">
        <img src="@/assets/img/encanta.png" alt="Encanta Logo" class="mx-auto w-20 mb-2" />
        <h2 class="text-2xl font-bold text-fuchsia-600">Novo Técnico</h2>
      </div>
      <form @submit.prevent="onSubmit" autocomplete="off">
        <div class="flex flex-col items-center mb-4">
          <label class="cursor-pointer flex flex-col items-center">
            <div
              class="w-24 h-24 rounded-full bg-fuchsia-50 flex items-center justify-center overflow-hidden border-2 border-fuchsia-200 mb-2">
              <img v-if="form.preview" :src="form.preview || ''" alt="Foto do Técnico" class="object-cover w-full h-full" />
              <span v-else class="fa-solid fa-user text-4xl text-fuchsia-300"></span>
            </div>
            <input type="file" accept="image/*" class="hidden" @change="onFotoChange" />
            <span class="text-xs text-fuchsia-500">Adicionar uma foto</span>
          </label>
        </div>
        <div class="mb-3">
          <input v-model="form.nome" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Nome" required />
          <input v-model="form.email" type="email" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Email" required />
          <input v-model="form.password" type="password" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Senha" required />
          <input v-model="form.confirmPassword" type="password"
            class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Confirme sua Senha" required />
          <input v-model="form.telefone" type="text" maxlength="16"
            class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Celular"
            @input="form.telefone = formatCelular(form.telefone)" />
          <input v-model="form.cpf" type="text" maxlength="14"
            class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="CPF"
            @input="form.cpf = formatCPF(form.cpf)" />
          <input v-model="form.cep" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="CEP" @blur="onCepChange" @input="form.cep = formatCEP(form.cep)" />
          <input v-model="form.logradouro" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Logradouro" />
          <input v-model="form.numero" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Número" />
          <input v-model="form.complemento" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Complemento" />
          <input v-model="form.bairro" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Bairro" />
          <input v-model="form.cidade" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2"
            placeholder="Cidade" required />
          <select v-model="form.estado" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required>
            <option value="" disabled selected>Selecione um estado</option>
            <option v-for="uf in ufs" :key="uf" :value="uf">{{ uf }}</option>
          </select>
          <div class="flex items-center mb-2">
            <input v-model="form.termos" type="checkbox" id="termos" class="mr-2" required />
            <label for="termos" class="text-xs text-gray-600">Afirmo que as informações acima são verdadeiras</label>
          </div>
        </div>
        <button type="submit" class="btn-gradient w-full py-2 rounded-lg font-semibold transition">
          <i class="fas fa-user-plus mr-2"></i>
          Registrar
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { formatCPF, formatCelular, formatCEP } from '@/utils/utils'

const props = defineProps<{
  show: boolean
  form: any
}>()

const form = props.form
const emit = defineEmits(['close', 'submit', 'foto-change', 'cep-change'])

const ufs = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]


function onClose() {
  emit('close')
}
function onSubmit() {
  emit('submit', { ...props.form })
}
function onFotoChange(e: Event) {
  emit('foto-change', e)
}
function onCepChange() {
  emit('cep-change')
}
</script>