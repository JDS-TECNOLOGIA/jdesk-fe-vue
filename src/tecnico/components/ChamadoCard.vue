<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
const props = defineProps(['chamado'])

const timer = ref('00:00:00')
let interval: any = null

function getStatusLabel(status: number) {
  return status === 0 ? 'ABERTO'
    : status === 1 ? 'FECHADO'
    : status === 2 ? 'PAUSADO'
    : status === 3 ? 'REJEITADO'
    : status === 4 ? 'EM ANDAMENTO'
    : '---'
}

function startTimerFrom(horarioInicio: string) {
  stopTimer()
  if (!horarioInicio) return
  interval = setInterval(() => {
    const diff = Math.floor((Date.now() - new Date(horarioInicio).getTime()) / 1000)
    const h = Math.floor(diff / 3600)
    const m = Math.floor((diff % 3600) / 60)
    const s = diff % 60
    timer.value = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }, 1000)
}

watch(() => props.chamado.status, (newStatus) => {
  if (newStatus === 4 && props.chamado.horario_inicio) {
    startTimerFrom(props.chamado.horario_inicio)
  } else {
    stopTimer()
  }
})

onMounted(() => {
  if (props.chamado.status === 4 && props.chamado.horario_inicio) {
    startTimerFrom(props.chamado.horario_inicio)
  }
})
onUnmounted(stopTimer)

function stopTimer() {
  if (interval) clearInterval(interval)
}
</script>

<template>
  <div class="bg-white rounded-xl shadow p-5 w-full max-w-sm flex flex-col gap-2">
    <div class="flex justify-between items-start">
      <div>
        <p class="font-bold text-gray-800">#{{ chamado.id }}</p>
        <p class="text-sm text-gray-700">{{ chamado.titulo }}</p>
      </div>
      <span
        class="text-xs font-bold px-2 py-1 rounded-full"
        :class="{
          'bg-blue-100 text-blue-600': chamado.status === 0,
          'bg-green-100 text-green-600': chamado.status === 1,
          'bg-yellow-100 text-yellow-600': chamado.status === 2,
          'bg-red-100 text-red-600': chamado.status === 3,
          'bg-orange-100 text-orange-600': chamado.status === 4
        }"
      >
        {{ getStatusLabel(chamado.status) }}
      </span>
    </div>

    <div class="text-sm text-gray-600">
      <p><i class="fas fa-user mr-1"></i> {{ chamado.cliente }}</p>
      <p><i class="fas fa-map-marker-alt mr-1"></i> {{ chamado.endereco }}</p>
      <p><i class="fas fa-phone mr-1"></i> {{ chamado.telefone }}</p>
      <p class="text-sm mt-1 text-green-600"><i class="fas fa-location-arrow mr-1"></i>{{ chamado.distancia }}</p>
    </div>

    <div v-if="chamado.observacao" class="bg-gray-100 rounded p-2 text-xs text-gray-700">
      <strong>Obs:</strong> {{ chamado.observacao }}
    </div>

    <!-- Timer e botão pausar se em andamento -->
    <div v-if="chamado.status === 4" class="flex flex-col items-center my-2">
      <div class="text-2xl font-bold text-orange-600 timer-pulse">{{ timer }}</div>
      <p class="text-xs text-orange-600 mb-2">Tempo decorrido</p>
      <button class="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
        @click="$emit('pausar')">
        <i class="fas fa-pause mr-2"></i>Pausar
      </button>
    </div>

    <!-- Botões aceitar/recusar só se status for aberto -->
    <div class="flex gap-2 mt-4" v-if="chamado.status === 0">
      <button class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
        @click="$emit('aceitar')">
        <i class="fas fa-check mr-2"></i>Aceitar
      </button>
      <button class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
        @click="$emit('recusar')">
        <i class="fas fa-times mr-2"></i>Recusar
      </button>
    </div>
  </div>
</template>

<style scoped>
.card-hover { transition: all 0.3s ease; }
.card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
.timer-pulse { animation: pulse 2s infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
</style>
