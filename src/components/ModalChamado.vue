<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div class="bg-white rounded-xl shadow-lg w-full max-w-lg p-8 relative overflow-y-auto max-h-[90vh]">
      <button class="absolute top-4 right-4 text-gray-400 hover:text-fuchsia-600 text-xl" @click="onClose">
        <i class="fas fa-times"></i>
      </button>
      <div class="text-center mb-6">
        <img src="@/assets/img/encanta.png" alt="Encanta Logo" class="mx-auto w-20 mb-2" />
        <h2 class="text-2xl font-bold text-fuchsia-600">{{ title }}</h2>
      </div>
      <form @submit.prevent="onSubmit" autocomplete="off">
        <select v-model="form.tecnico" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required>
          <option value="" disabled selected>Selecione o técnico</option>
          <option v-for="t in tecnicos" :key="t.id" :value="t.id">{{ t.nome }}</option>
        </select>
        <input v-model="form.cep" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="CEP" @blur="onCepChange" @input="form.cep = formatCEP(form.cep)"/>
        <input v-model="form.logradouro" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Rua" />
        <input v-model="form.numero" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Número" />
        <input v-model="form.bairro" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Bairro" />
        <input v-model="form.cidade" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Cidade" />
        <select v-model="form.estado" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required>
          <option value="" disabled selected>Selecione um estado</option>
          <option v-for="uf in ufs" :key="uf" :value="uf">{{ uf }}</option>
        </select>
        <input v-model="form.cliente" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Nome do cliente" required />
        <input v-model="form.data" type="datetime-local" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required />
        <select v-model="form.tipo" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required>
          <option value="" disabled selected>Selecione o tipo de atendimento</option>
          <option v-for="tipo in tiposServico" :key="tipo.id" :value="tipo.id">
            {{ tipo.descricao }}
          </option>
        </select>
        <input v-model="form.valorServico" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Valor do serviço" />
        <input v-model="form.valorTecnico" type="text" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" placeholder="Valor pago ao técnico" />
        <select v-model="form.loja" class="w-full px-3 py-2 rounded-lg border border-gray-200 mb-2" required>
          <option value="" disabled selected>Selecione a loja</option>
          <option v-for="l in lojas" :key="l.id" :value="l.id">{{ l.nome }}</option>
        </select>
        <input type="file" accept="application/pdf" class="w-full mb-4" @change="onPDFChange" />
        <button type="submit" class="btn-gradient w-full py-2 rounded-lg font-semibold transition">
          <i :class="submitIcon + ' mr-2'"></i>
          {{ submitLabel }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { formatCEP } from '@/utils/utils'
import { fetchTiposServico } from '@/api/chamados'

const props = defineProps<{
  show: boolean
  form: any
  tecnicos: Array<any>
  lojas: Array<any>
  title?: string
  submitLabel?: string
  submitIcon?: string
}>()
const emit = defineEmits(['close', 'submit', 'cep-change', 'pdf-change'])

const ufs = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

const tiposServico = ref<any[]>([])
const form = props.form

onMounted(async () => {
  tiposServico.value = await fetchTiposServico()
})

function onClose() {
  emit('close')
}
function onSubmit() {
  emit('submit', { ...form })
}
function onCepChange() {
  emit('cep-change')
}
function onPDFChange(e: Event) {
  emit('pdf-change', e)
}
</script>