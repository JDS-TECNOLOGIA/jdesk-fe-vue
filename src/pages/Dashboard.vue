<script setup lang="ts">
import Sidebar from '@/components/Sidebar.vue'
import { fetchTecnicos, createTecnico, updateTecnico } from '@/api/tecnico'
import { fetchLojas, createLoja } from '@/api/loja'
import { fetchChamados, createChamado } from '@/api/chamados'
import { ref, computed, onMounted, watch } from 'vue'
import ModalTecnico from '@/components/ModalTecnico.vue'
import ModalLoja from '@/components/ModalLoja.vue'
import ModalChamado from '@/components/ModalChamado.vue'
import ModalUser from '@/components/ModalUser.vue'
import { registerUser, fetchTiposAcesso } from '@/api/user'
import { formatCEP, buscarEndereco, formatDateForInput } from '@/utils/utils'
import { fetchTiposServico, updateChamado } from '@/api/chamados'


const showModalUser = ref(false)
const userForm = ref({
  username: '',
  email: '',
  password: '',
  tipo: ''
})
const tiposAcesso = ref<any[]>([])

async function openModalUser() {
  try {
    tiposAcesso.value = await fetchTiposAcesso()
  } catch (e) {
    // fallback local se a API falhar
    tiposAcesso.value = [
      { id: 1, descricao: 'master' },
      { id: 2, descricao: 'comum' },
      { id: 3, descricao: 'técnico' }
    ]
  }
  showModalUser.value = true
}
function closeModalUser() {
  showModalUser.value = false
  userForm.value = { username: '', email: '', password: '', tipo: '' }
}

async function submitUser(formPayload: any) {
  try {
    await registerUser(formPayload)
    closeModalUser()
    // Atualize a lista de usuários se necessário
  } catch (e: any) {
    alert(e.message || 'Erro ao cadastrar usuário.')
  }
}


// Estados reativos
const usuariosApi = ref<any[]>([]) // Implemente fetchUsuarios se tiver endpoint
const tecnicosApi = ref<any[]>([])
const lojasApi = ref<any[]>([])
const chamadosApi = ref<any[]>([])
const tiposServico = ref<any[]>([])

const loadingTecnicos = ref(false)
const loadingLojas = ref(false)
const loadingChamados = ref(false)

const editingTecnico = ref<any>(null)

// Funções para buscar dados
async function carregarTecnicos() {
  loadingTecnicos.value = true
  try {
    tecnicosApi.value = await fetchTecnicos()
  } finally {
    loadingTecnicos.value = false
  }
}
async function carregarLojas() {
  loadingLojas.value = true
  try {
    lojasApi.value = await fetchLojas()
  } finally {
    loadingLojas.value = false
  }
}
async function carregarChamados() {
  loadingChamados.value = true
  try {
    chamadosApi.value = await fetchChamados()
  } finally {
    loadingChamados.value = false
  }
}
onMounted(async () => {
  carregarTecnicos()
  carregarLojas()
  carregarChamados()
  tiposServico.value = await fetchTiposServico()
})

// Tabs e navegação
const tabs = [
  { key: 'usuarios', label: 'Usuários', icon: 'fa-users' },
  { key: 'tecnicos', label: 'Técnicos', icon: 'fa-user-tie' },
  { key: 'lojas', label: 'Lojas', icon: 'fa-store' },
  { key: 'chamados', label: 'Chamados', icon: 'fa-ticket-alt' },
]
const currentTab = ref('usuarios')
const search = ref('')
const sidebarOpen = ref(false)

// Usuários (exemplo, ajuste conforme seu backend)
const showModal = ref(false)
const editModal = ref(false)
const form = ref({ username: '', email: '', password: '', confirmPassword: '' })
const editingUser = ref<{ id: number; nome: string; email: string; status: string } | null>(null)

function openModal() { showModal.value = true }
function closeModal() {
  showModal.value = false
  form.value = { username: '', email: '', password: '', confirmPassword: '' }
}
function submitForm() { closeModal() }
function openEditModal(user: { id: number; nome: string; email: string; status: string }) {
  editingUser.value = { ...user }
  editModal.value = true
}
function closeEditModal() {
  editModal.value = false
  editingUser.value = null
}
function toggleStatus() {
  if (editingUser.value) {
    editingUser.value.status = editingUser.value.status === 'Ativo' ? 'Inativo' : 'Ativo'
  }
}
function resetPassword() {
  alert('Link de redefinição de senha enviado para ' + editingUser.value?.email)
}
function saveEdit() { closeEditModal() }

// Técnicos
const showModalTecnico = ref(false)
const editModalTecnico = ref(false)
const tecnicoForm = ref({
  nome: '',
  nivel: null,
  email: '',
  telefone: '',
  cpf: '',
  endereco: '',
  logradouro: '',
  numero: '',
  bairro: '',
  complemento: '',
  cidade: '',
  estado: '',
  cep: '',
  habilitado: true,
  termos: false,
  foto: null as File | null,
  preview: ''
})


function openModalTecnico() { showModalTecnico.value = true }
function closeModalTecnico() {
  showModalTecnico.value = false
  tecnicoForm.value = {
    password: '',
    confirmPassword: '',
    nome: '',
    nivel: null,
    email: '',
    telefone: '',
    cpf: '',
    endereco: '',
    logradouro: '',
    numero: '',
    bairro: '',
    complemento: '',
    cidade: '',
    estado: '',
    cep: '',
    habilitado: true,
    termos: false,
    foto: null as File | null,
    preview: ''
  }
}
async function submitTecnico(formPayload) {
  try {
    const payload = {
      nome: formPayload.nome,
      nivel: formPayload.nivel, // deve ser o ID do nível
      email: formPayload.email,
      telefone: formPayload.telefone,
      cpf: formPayload.cpf,
      // Monta endereco completo se possível
      endereco: [formPayload.logradouro, formPayload.numero, formPayload.bairro].filter(Boolean).join(', '),
      numero: formPayload.numero,
      bairro: formPayload.bairro,
      complemento: formPayload.complemento,
      cidade: formPayload.cidade,
      estado: formPayload.estado,
      cep: formPayload.cep,
      habilitado: formPayload.habilitado ?? true,
      termos: formPayload.termos,
      // foto: formPayload.foto, // para enviar foto, precisa adaptar para multipart/form-data
    }
    console.log('Payload técnico enviado:', payload)
    await createTecnico(payload)
    await carregarTecnicos()
    closeModalTecnico()
  } catch (e) {
    alert('Erro ao cadastrar técnico. Verifique os dados e tente novamente.')
  }
}
function openEditTecnico(tecnico: any) {
  editingTecnico.value = {
    ...tecnico,
    logradouro: tecnico.endereco || '',
    preview: tecnico.preview || '', // garante que preview existe
    password: '',
    confirmPassword: ''
  }
  editModalTecnico.value = true
}
function closeEditTecnico() {
  editModalTecnico.value = false
  editingTecnico.value = null
}
async function saveEditTecnico(formPayload: any) {
  // Chame sua função de updateTecnico aqui, passando o ID e os dados editados
  await updateTecnico(editingTecnico.value.id, formPayload)
  await carregarTecnicos()
  closeEditTecnico()
}
function onFotoChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    tecnicoForm.value.foto = file
    const reader = new FileReader()
    reader.onload = ev => {
      tecnicoForm.value.preview = ev.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

async function onCepChangeTecnico() {
  if (!tecnicoForm.value?.cep) return
  const result = await buscarEndereco(tecnicoForm.value.cep)
  if (result) {
    tecnicoForm.value.logradouro = result.logradouro
    tecnicoForm.value.bairro = result.bairro
    tecnicoForm.value.cidade = result.cidade
    tecnicoForm.value.estado = result.estado
  }
}
async function onCepChangeEditTecnico() {
  if (!editingTecnico.value?.cep) return
  const result = await buscarEndereco(editingTecnico.value.cep)
  if (result) {
    editingTecnico.value.logradouro = result.logradouro
    editingTecnico.value.bairro = result.bairro
    editingTecnico.value.cidade = result.cidade
    editingTecnico.value.estado = result.estado
  }
}

// Lojas
const showModalLoja = ref(false)
const editModalLoja = ref(false)
const lojaForm = ref({
  nome: '',
  cnpj: '',
  cep: '',
  logradouro: '',
  numero: '',
  complemento: '',
  bairro: '',
  estado: '',
  cidade: '',
  email: '',
  telefone: ''
})
const editingLoja = ref<any>(null)

function openModalLoja() { showModalLoja.value = true }
function closeModalLoja() {
  showModalLoja.value = false
  lojaForm.value = {
    nome: '',
    cnpj: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    estado: '',
    cidade: '',
    email: '',
    telefone: ''
  }
}
async function submitLoja(payload: any) {
  try {
    await createLoja(payload)
    await carregarLojas()
    closeModalLoja()
  } catch (e) {
    alert('Erro ao cadastrar loja. Verifique os dados e tente novamente.')
  }
}
function openEditLoja(loja: any) {
  editingLoja.value = {
    ...loja,
    logradouro: loja.endereco || '', // mapeia endereco para logradouro
    numero: loja.numero || '',
    bairro: loja.bairro || '',
    cidade: loja.cidade || '',
    estado: loja.estado || '',
    cep: loja.cep || '',
    complemento: loja.complemento || '',
    email: loja.email || '',
    telefone: loja.telefone || ''
  }
  editModalLoja.value = true
}
function closeEditLoja() {
  editModalLoja.value = false
  editingLoja.value = null
}
function saveEditLoja() { closeEditLoja() }


// Lojas
async function onCepChangeLoja() {
  if (!lojaForm.value?.cep) return
  const result = await buscarEndereco(lojaForm.value.cep)
  if (result) {
    lojaForm.value.logradouro = result.logradouro
    lojaForm.value.bairro = result.bairro
    lojaForm.value.cidade = result.cidade
    lojaForm.value.estado = result.estado
  }
}
async function onCepChangeEditLoja() {
  if (!editingLoja.value?.cep) return
  const result = await buscarEndereco(editingLoja.value.cep)
  if (result) {
    editingLoja.value.logradouro = result.logradouro
    editingLoja.value.bairro = result.bairro
    editingLoja.value.cidade = result.cidade
    editingLoja.value.estado = result.estado
  }
}

// Chamados
const chamadoForm = ref({
  tecnico: '',
  cep: '',
  logradouro: '',
  numero: '',
  bairro: '',
  cidade: '',
  estado: '',
  cliente: '',
  data: '',
  tipo: '',
  valorServico: '',
  valorTecnico: '',
  loja: '',
  pdf: null as File | null
})
const showModalChamado = ref(false)
const editModalChamado = ref(false)
const editingChamado = ref<any>(null)

function openModalChamado() { showModalChamado.value = true }
function closeModalChamado() {
  showModalChamado.value = false
  chamadoForm.value = {
    tecnico: '',
    cep: '',
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    cliente: '',
    data: '',
    tipo: '',
    valorServico: '',
    valorTecnico: '',
    loja: '',
    pdf: null
  }
}
async function submitChamado(formPayload) {
  const payload = {
    tecnico: formPayload.tecnico || null,
    cep_cliente: formPayload.cep,
    rua_cliente: formPayload.logradouro,
    numero_cliente: formPayload.numero,
    bairro_cliente: formPayload.bairro,
    cidade_cliente: formPayload.cidade,
    estado_cliente: formPayload.estado,
    nome_cliente: formPayload.cliente,
    data_atendimento: formPayload.data,
    tipo_atendimento: formPayload.tipo,
    valor_servico: formPayload.valorServico,
    valor_tecnico: formPayload.valorTecnico,
    loja: formPayload.loja || null,
    status: 0,
    aceito: false,
  }
  await createChamado(payload)
  await carregarChamados()
  closeModalChamado()
}
function openEditChamado(item: any) {
  editingChamado.value = {
    id: item.id,
    tecnico: item.tecnico || '',
    cep: item.cep_cliente || '',
    logradouro: item.rua_cliente || '',
    numero: item.numero_cliente || '',
    bairro: item.bairro_cliente || '',
    cidade: item.cidade_cliente || '',
    estado: item.estado_cliente || '',
    cliente: item.nome_cliente || '',
    data: formatDateForInput(item.data_atendimento),
    tipo: item.tipo_atendimento || '',
    valorServico: item.valor_servico || '',
    valorTecnico: item.valor_tecnico || '',
    loja: item.loja || '',
    pdf: null
  }
  editModalChamado.value = true
}
function closeEditChamado() {
  editModalChamado.value = false
  setTimeout(() => {
    editingChamado.value = null
  }, 300)
}
async function saveEditChamado() {
  if (!editingChamado.value) return
  const payload = {
    tecnico: editingChamado.value.tecnico || null,
    cep_cliente: editingChamado.value.cep,
    rua_cliente: editingChamado.value.logradouro,
    numero_cliente: editingChamado.value.numero,
    bairro_cliente: editingChamado.value.bairro,
    cidade_cliente: editingChamado.value.cidade,
    estado_cliente: editingChamado.value.estado,
    nome_cliente: editingChamado.value.cliente,
    data_atendimento: editingChamado.value.data,
    tipo_atendimento: editingChamado.value.tipo,
    valor_servico: editingChamado.value.valorServico,
    valor_tecnico: editingChamado.value.valorTecnico,
    loja: editingChamado.value.loja || null,
    status: 0,
    aceito: false,
  }
  await updateChamado(editingChamado.value.id, payload)
  await carregarChamados()
  closeEditChamado()
}
function onPDFChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) chamadoForm.value.pdf = file
}
async function onCepChangeChamado() {
  if (!chamadoForm.value?.cep) return
  const result = await buscarEndereco(chamadoForm.value.cep)
  if (result) {
    chamadoForm.value.logradouro = result.logradouro
    chamadoForm.value.bairro = result.bairro
    chamadoForm.value.cidade = result.cidade
    chamadoForm.value.estado = result.estado
  }
}
async function onCepChangeEditChamado() {
  if (!editingChamado.value?.cep) return
  const result = await buscarEndereco(editingChamado.value.cep)
  if (result) {
    editingChamado.value.logradouro = result.logradouro
    editingChamado.value.bairro = result.bairro
    editingChamado.value.cidade = result.cidade
    editingChamado.value.estado = result.estado
  }
}

// Buscar ao trocar de aba
watch(currentTab, (tab) => {
  if (tab === 'tecnicos') carregarTecnicos()
  if (tab === 'lojas') carregarLojas()
  if (tab === 'chamados') carregarChamados()
})

// Atualizar filteredData
const filteredData = computed(() => {
  if (currentTab.value === 'tecnicos') {
    return tecnicosApi.value.filter(item =>
      (item.nome || '').toLowerCase().includes(search.value.toLowerCase())
    )
  }
  if (currentTab.value === 'lojas') {
    return lojasApi.value.filter(item =>
      (item.nome || '').toLowerCase().includes(search.value.toLowerCase())
    )
  }
  if (currentTab.value === 'usuarios') {
    return usuariosApi.value.filter(item =>
      (item.nome || '').toLowerCase().includes(search.value.toLowerCase())
    )
  }
  if (currentTab.value === 'chamados') {
    return chamadosApi.value.filter(item =>
      (item.nome_cliente || '').toLowerCase().includes(search.value.toLowerCase())
    )
  }
  return []
})
function getTecnicoNome(id: number) {
  const t = tecnicosApi.value.find(t => t.id === id)
  return t ? t.nome : ''
}
function getLojaNome(id: number) {
  const l = lojasApi.value.find(l => l.id === id)
  return l ? l.nome : ''
}
function getTipoDescricao(id: number) {
  const tipo = tiposServico.value.find(t => t.id === id)
  return tipo ? tipo.descricao : ''
}
</script>

<template>
  <div class="flex min-h-screen bg-gradient-to-br from-fuchsia-50 to-pink-50 font-sans">
    <!-- Sidebar -->
    <Sidebar
      v-model="sidebarOpen"
      :currentTab="currentTab"
    />

    <!-- Main Content -->
    <main class="flex-1 min-h-screen transition-all duration-300 flex flex-col p-4 md:p-6">
      <!-- Botão menu mobile -->
      <button class="text-fuchsia-600 md:hidden mb-4" @click="sidebarOpen = true">
        <i class="fas fa-bars text-2xl"></i>
      </button>
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <div class="flex items-center gap-4">
          <button class="text-fuchsia-600" @click="sidebarOpen = true">
            <i class="fas fa-bars text-2xl"></i>
          </button>
          <div class="text-gray-500 text-sm">
            Dashboard /
            <span class="text-fuchsia-600 font-medium">
              {{tabs.find(t => t.key === currentTab)?.label}}
            </span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-right">
            <div class="text-sm font-medium text-gray-700">Admin</div>
            <div class="text-xs text-gray-400">admin@exemplo.com</div>
          </div>
          <div
            class="w-10 h-10 rounded-full bg-fuchsia-100 flex items-center justify-center text-fuchsia-600 font-bold">A
          </div>
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <!-- Card - Total de Usuários -->
        <div class="bg-white rounded-xl shadow p-4 flex justify-between items-center">
          <div>
            <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
              <i class="fas fa-users text-fuchsia-500 text-base bg-fuchsia-100 p-1 rounded-md"></i>
              Total de Usuários
            </div>
            <div class="text-xl font-bold text-center text-gray-800 mt-1">1,248</div>
            <div class="text-green-500 text-sm mt-1 flex items-center gap-1">
              <i class="fas fa-arrow-up"></i> 12% este mês
            </div>
          </div>
        </div>

        <!-- Card - Técnicos Ativos -->
        <div class="bg-white rounded-xl shadow p-4 flex justify-between items-center">
          <div>
            <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
              <i class="fas fa-user-tie text-violet-500 text-base bg-violet-100 p-1 rounded-md"></i>
              Técnicos Ativos
            </div>
            <div class="text-xl font-bold text-center text-gray-800 mt-1">64</div>
            <div class="text-green-500 text-sm mt-1 flex items-center gap-1">
              <i class="fas fa-arrow-up"></i> 4% este mês
            </div>
          </div>
        </div>

        <!-- Card - Lojas Ativas -->
        <div class="bg-white rounded-xl shadow p-4 flex justify-between items-center">
          <div>
            <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
              <i class="fas fa-store text-blue-500 text-base bg-blue-100 p-1 rounded-md"></i>
              Lojas Ativas
            </div>
            <div class="text-xl font-bold text-center text-gray-800 mt-1">12</div>
            <div class="text-green-500 text-sm mt-1 flex items-center gap-1">
              <i class="fas fa-arrow-up"></i> 35% este mês
            </div>
          </div>
        </div>

        <!-- Card - Chamados Hoje -->
        <div class="bg-white rounded-xl shadow p-4 flex justify-between items-center">
          <div>
            <div class="text-gray-500 text-sm font-medium flex items-center gap-2">
              <i class="fas fa-ticket-alt text-pink-500 text-base bg-pink-100 p-1 rounded-md"></i>
              Chamados Hoje
            </div>
            <div class="text-xl font-bold text-center text-gray-800 mt-1">24</div>
            <div class="text-red-500 text-sm mt-1 flex items-center gap-1">
              <i class="fas fa-arrow-down"></i> 8% este mês
            </div>
          </div>
        </div>
      </div>


      <!-- Tabs -->
      <div class="flex border-b border-fuchsia-200 mb-4 gap-2">
        <button v-for="tab in tabs" :key="tab.key" @click="currentTab = tab.key" :class="[
          'px-4 py-2 font-medium transition',
          currentTab === tab.key
            ? 'border-b-2 border-fuchsia-500 text-fuchsia-600'
            : 'text-gray-500 hover:text-fuchsia-600'
        ]">
          {{ tab.label }}
        </button>
      </div>

      <!-- Search -->
      <div class="flex items-center gap-2 mb-4">
        <input v-model="search" type="text" placeholder="Buscar por nome..."
          class="w-full md:w-80 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition" />
        <i class="fas fa-search text-gray-400 -ml-8"></i>
      </div>

      <!-- Table padrão (Usuários, Técnicos, Lojas) -->
      <div v-if="currentTab !== 'chamados'" class="overflow-x-auto rounded-lg shadow bg-white">
        <table class="min-w-full">
          <thead>
            <tr class="bg-fuchsia-50">
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">ID</th>
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">
                <!-- Nome dinâmico -->
                {{ currentTab === 'lojas' ? 'Nome da Loja' : currentTab === 'tecnicos' ? 'Nome do Técnico' : 'Nome' }}
              </th>
              <!-- Campos extras para técnicos -->
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700" v-if="currentTab === 'tecnicos'">
                Email</th>
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700" v-if="currentTab === 'tecnicos'">
                Telefone</th>
              <!-- Campos extras para lojas -->
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700" v-if="currentTab === 'lojas'">CNPJ
              </th>
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700" v-if="currentTab === 'lojas'">
                Cidade</th>
              <!-- Email para usuários -->
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700" v-if="currentTab === 'usuarios'">
                Email</th>
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Status</th>
              <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredData" :key="item.id" class="border-b last:border-b-0 hover:bg-fuchsia-50/30">
              <td class="py-2 px-4">{{ item.id }}</td>
              <td class="py-2 px-4">{{ item.nome }}</td>
              <!-- Técnicos -->
              <td class="py-2 px-4" v-if="currentTab === 'tecnicos'">{{ item.email }}</td>
              <td class="py-2 px-4" v-if="currentTab === 'tecnicos'">{{ item.telefone }}</td>
              <!-- Lojas -->
              <td class="py-2 px-4" v-if="currentTab === 'lojas'">{{ item.cnpj }}</td>
              <td class="py-2 px-4" v-if="currentTab === 'lojas'">{{ item.cidade }}</td>
              <!-- Usuários -->
              <td class="py-2 px-4" v-if="currentTab === 'usuarios'">{{ item.email }}</td>
              <td class="py-2 px-4">
                <span :class="['px-2 py-1 rounded text-xs font-semibold',
                  item.status === 'Ativo' ? 'bg-green-100 text-green-700' :
                    item.status === 'Inativo' ? 'bg-gray-100 text-gray-500' :
                      'bg-yellow-100 text-yellow-700'
                ]">{{ item.status }}</span>
              </td>
              <td class="py-2 px-4 flex gap-2">
                <button class="p-2 rounded hover:bg-fuchsia-100 text-fuchsia-600 transition"
                  @click="currentTab === 'lojas' ? openEditLoja(item) : currentTab === 'tecnicos' ? openEditTecnico(item) : openEditModal(item)">
                  <i class="fas fa-edit"></i>
                </button>
                <button class="p-2 rounded hover:bg-red-100 text-red-600 transition">
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Chamados Table -->
      <div v-if="currentTab === 'chamados'">
        <div class="overflow-x-auto rounded-lg shadow bg-white mt-6">
          <table class="min-w-full">
            <thead>
              <tr class="bg-fuchsia-50">
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">ID</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Técnico</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Cliente</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Data</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Tipo</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Loja</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Status</th>
                <th class="py-3 px-4 text-left text-xs font-semibold text-fuchsia-700">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in filteredData" :key="item.id" class="border-b last:border-b-0 hover:bg-fuchsia-50/30">
                <td class="py-2 px-4">{{ item.id }}</td>
                <td class="py-2 px-4">{{ getTecnicoNome(item.tecnico) }}</td>
                <td class="py-2 px-4">{{ item.nome_cliente }}</td>
                <td class="py-2 px-4">{{ item.data_atendimento }}</td>
                <td class="py-2 px-4">{{ getTipoDescricao(item.tipo_atendimento) }}</td>
                <td class="py-2 px-4">{{ getLojaNome(item.loja) }}</td>
                <td class="py-2 px-4">
                  <span :class="[
                    'px-2 py-1 rounded text-xs font-semibold',
                    item.status === 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  ]">
                    {{ item.status === 0 ? 'Aberto' : item.status }}
                  </span>
                </td>
                <td class="py-2 px-4 flex gap-2">
                  <button class="p-2 rounded hover:bg-fuchsia-100 text-fuchsia-600 transition"
                    @click="openEditChamado(item)">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="p-2 rounded hover:bg-red-100 text-red-600 transition">
                    <i class="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <!-- Add Buttons -->
      <div v-if="currentTab === 'usuarios'" class="mt-6 text-right">
        <button class="btn-gradient flex items-center gap-2" @click="openModalUser">
          <i class="fas fa-plus"></i>
          Novo Usuário
        </button>
      </div>
      <div v-else-if="currentTab === 'tecnicos'" class="mt-6 text-right">
        <button class="btn-gradient flex items-center gap-2" @click="openModalTecnico">
          <i class="fas fa-plus"></i>
          Novo Técnico
        </button>
      </div>
      <div v-if="currentTab === 'lojas'" class="mt-6 text-right">
        <button class="btn-gradient flex items-center gap-2" @click="openModalLoja">
          <i class="fas fa-plus"></i>
          Nova Loja
        </button>
      </div>
      <div v-if="currentTab === 'chamados'" class="mt-6 text-right">
        <button class="btn-gradient flex items-center gap-2" @click="openModalChamado">
          <i class="fas fa-plus"></i>
          Novo Chamado
        </button>
      </div>

      <!-- Modais -->
      <!-- Usuário -->
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div class="bg-white rounded-xl shadow-lg w-full max-w-md p-8 relative">
          <button class="absolute top-4 right-4 text-gray-400 hover:text-fuchsia-600 text-xl" @click="closeModal">
            <i class="fas fa-times"></i>
          </button>
          <div class="text-center mb-6">
            <img src="@/assets/img/encanta.png" alt="Encanta Logo" class="mx-auto w-20 mb-2" />
            <h2 class="text-2xl font-bold text-fuchsia-600">Cadastro</h2>
          </div>
          <form @submit.prevent="submitForm" autocomplete="off">
            <div class="mb-4 relative">
              <span class="fa-solid fa-user absolute left-3 top-1/2 -translate-y-1/2 text-fuchsia-400"></span>
              <input v-model="form.username" type="text"
                class="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition"
                placeholder="Nome:" required />
            </div>
            <div class="mb-4 relative">
              <span class="fa-solid fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-fuchsia-400"></span>
              <input v-model="form.email" type="email"
                class="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition"
                placeholder="Email:" required />
            </div>
            <div class="mb-4 relative">
              <span class="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-fuchsia-400"></span>
              <input v-model="form.password" type="password"
                class="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition"
                placeholder="Crie uma senha:" required />
            </div>
            <div class="mb-6 relative">
              <span class="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-fuchsia-400"></span>
              <input v-model="form.confirmPassword" type="password"
                class="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition"
                placeholder="Confirme sua senha" required />
            </div>
            <button type="submit" class="btn-gradient w-full py-2 rounded-lg font-semibold transition">
              <i class="fas fa-check mr-2"></i>
              Criar Conta
            </button>
          </form>
        </div>
      </div>

      <!-- Modal de Edição -->
      <div v-if="editModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div class="bg-white rounded-xl shadow-lg w-full max-w-md p-8 relative">
          <button class="absolute top-4 right-4 text-gray-400 hover:text-fuchsia-600 text-xl" @click="closeEditModal">
            <i class="fas fa-times"></i>
          </button>
          <div class="text-center mb-6">
            <h2 class="text-2xl font-bold text-fuchsia-600">Editar Usuário</h2>
          </div>
          <form @submit.prevent="saveEdit" autocomplete="off">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input v-model="editingUser!.nome" type="text"
                class="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition"
                required />
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input v-model="editingUser!.email" type="email"
                class="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition"
                required />
            </div>
            <div class="mb-4 flex items-center gap-2">
              <span class="text-sm font-medium text-gray-700">Status:</span>
              <span :class="[
                'px-2 py-1 rounded text-xs font-semibold',
                editingUser?.status === 'Ativo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
              ]">{{ editingUser?.status }}</span>
              <button type="button"
                class="ml-2 px-3 py-1 rounded bg-fuchsia-100 text-fuchsia-600 hover:bg-fuchsia-200 transition text-xs font-semibold"
                @click="toggleStatus">
                {{ editingUser?.status === 'Ativo' ? 'Desativar' : 'Ativar' }}
              </button>
            </div>
            <div class="mb-6">
              <button type="button"
                class="w-full py-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 font-semibold transition flex items-center justify-center gap-2"
                @click="resetPassword">
                <i class="fas fa-key"></i>
                Resetar Senha
              </button>
            </div>
            <button type="submit" class="btn-gradient w-full py-2 rounded-lg font-semibold transition">
              <i class="fas fa-save mr-2"></i>
              Salvar Alterações
            </button>
          </form>
        </div>
      </div>

      <!-- Modal de Cadastro de Técnico -->
      <ModalTecnico :show="showModalTecnico" :form="tecnicoForm" title="Novo Técnico" submit-label="Registrar"
        submit-icon="fas fa-user-plus" @close="closeModalTecnico" @submit="submitTecnico" @foto-change="onFotoChange"
        @cep-change="onCepChangeTecnico" />

      <!-- Modal de Edição de Técnico -->
      <ModalTecnico v-if="editModalTecnico && editingTecnico" :show="editModalTecnico" :form="editingTecnico"
        @close="closeEditTecnico" @submit="saveEditTecnico" @cep-change="onCepChangeEditTecnico" />

      <!-- Modal de Cadastro de Loja -->
      <ModalLoja :show="showModalLoja" :form="lojaForm" title="Nova Loja" submit-label="Criar Loja"
        submit-icon="fas fa-store" @close="closeModalLoja" @submit="submitLoja" @cep-change="onCepChangeLoja" />

      <!-- Modal de Edição de Loja -->
      <ModalLoja :show="editModalLoja" :form="editingLoja" title="Editar Loja" submit-label="Salvar Alterações"
        submit-icon="fas fa-save" @close="closeEditLoja" @submit="saveEditLoja" @cep-change="onCepChangeEditLoja" />

      <!-- Modal de Cadastro de Chamado -->
      <ModalChamado :show="showModalChamado" :form="chamadoForm" :tecnicos="tecnicosApi" :lojas="lojasApi"
        title="Novo Chamado" submit-label="Enviar" submit-icon="fas fa-paper-plane" @close="closeModalChamado"
        @submit="submitChamado" @cep-change="onCepChangeChamado" @pdf-change="onPDFChange" />

      <!-- Modal de Edição de Chamado -->
      <ModalChamado v-if="editModalChamado && editingChamado" :show="editModalChamado" :form="editingChamado"
        :tecnicos="tecnicosApi" :lojas="lojasApi" title="Editar Chamado" submit-label="Salvar Alterações"
        submit-icon="fas fa-save" @close="closeEditChamado" @submit="saveEditChamado"
        @cep-change="onCepChangeEditChamado" />

      <!-- ModalUser no template -->
      <ModalUser :show="showModalUser" :form="userForm" :tipos-acesso="tiposAcesso" title="Novo Usuário"
        submit-label="Registrar" @close="closeModalUser" @submit="submitUser" />


    </main>
  </div>
</template>
