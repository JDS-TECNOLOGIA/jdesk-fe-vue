<template>
  <div class="bg-white rounded-xl shadow-md card-hover p-6">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-bold text-gray-800">#{{ chamado.id }}</h3>
        <p class="text-gray-600">{{ chamado.titulo }}</p>
      </div>
      <span
        :class="[
          'px-3 py-1 rounded-full text-xs font-semibold',
          chamado.status === 0 ? 'bg-blue-100 text-blue-800' :
          chamado.status === 2 ? 'bg-orange-100 text-orange-800' :
          chamado.status === 1 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
        ]"
      >
        {{ statusLabel }}
      </span>
    </div>
    <div class="space-y-3 mb-4">
      <div class="flex items-center">
        <i class="fas fa-user text-gray-400 w-5 mr-3"></i>
        <span class="text-gray-700">{{ chamado.cliente }}</span>
      </div>
      <div class="flex items-start">
        <i class="fas fa-map-marker-alt text-gray-400 w-5 mr-3 mt-1"></i>
        <span class="text-gray-700 text-sm">{{ chamado.endereco }}</span>
      </div>
      <div class="flex items-center">
        <i class="fas fa-phone text-gray-400 w-5 mr-3"></i>
        <span class="text-gray-700">{{ chamado.telefone }}</span>
      </div>
      <div class="flex items-center" v-if="chamado.distancia">
        <i class="fas fa-location-arrow text-green-500 w-5 mr-3"></i>
        <span class="text-green-600 font-semibold">{{ chamado.distancia }}</span>
      </div>
    </div>
    <div class="bg-gray-50 rounded-lg p-3 mb-4" v-if="chamado.observacao">
      <p class="text-sm text-gray-600"><strong>Obs:</strong> {{ chamado.observacao }}</p>
    </div>
    <!-- Timer e botões -->
    <div v-if="chamado.status === 4" class="bg-orange-50 rounded-lg p-4 mb-4 text-center">
      <div class="text-2xl font-bold text-orange-600 timer-pulse">{{ timer }}</div>
      <p class="text-sm text-orange-600">Tempo decorrido</p>
    </div>
    <div class="flex gap-3" v-if="chamado.status === 0">
      <button class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
        @click="$emit('iniciar', chamado.id)">
        <i class="fas fa-play mr-2"></i>INICIAR SERVIÇO
      </button>
    </div>
    <div class="flex gap-3" v-if="chamado.status === 4">
      <button class="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
        @click="$emit('pausar', chamado.id)">
        <i class="fas fa-pause mr-2"></i>PAUSAR
      </button>
      <button class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
        @click="$emit('finalizar', chamado.id)">
        <i class="fas fa-check mr-2"></i>FINALIZAR
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
const props = defineProps(['chamado'])
const timer = ref('00:00:00')
let interval: any = null

const statusLabel = 
  props.chamado.status === 0 ? 'ABERTO' :
  props.chamado.status === 1 ? 'FECHADO' :
  props.chamado.status === 2 ? 'PAUSADO' :
  props.chamado.status === 3 ? 'REJEITADO' :
  props.chamado.status === 4 ? 'EM ANDAMENTO' : '---'

// Timer só se status for 4 (iniciado)
watch(() => props.chamado.status, (newStatus) => {
  if (newStatus === 4) startTimer()
  else stopTimer()
})

function startTimer() {
  stopTimer()
  let seconds = 0
  interval = setInterval(() => {
    seconds++
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    timer.value = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }, 1000)
}
function stopTimer() {
  if (interval) clearInterval(interval)
}
onUnmounted(stopTimer)
</script>

<style scoped>
.card-hover { transition: all 0.3s ease; }
.card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
.timer-pulse { animation: pulse 2s infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
</style>