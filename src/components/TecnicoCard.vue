<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

interface Tecnico {
  id: number
  nome: string
  email: string
  especialidade: string
}

const props = defineProps<{
  tecnico: Tecnico
}>()

const emit = defineEmits<{
  (e: 'editar', tecnico: Tecnico): void
  (e: 'deletar', id: number): void
}>()
</script>

<template>
  <div class="bg-white rounded-xl shadow-md p-4 flex flex-col gap-2 hover:shadow-lg transition">
    <h2 class="text-lg font-semibold text-gray-800">{{ tecnico.nome }}</h2>
    <p class="text-sm text-gray-500">{{ tecnico.email }}</p>
    <p class="text-sm text-gray-500">Especialidade: {{ tecnico.especialidade }}</p>

    <div class="flex justify-end gap-2 mt-2">
      <button
        class="text-sm text-primary hover:underline"
        @click="emit('editar', tecnico)"
      >
        Editar
      </button>
      <button
        class="text-sm text-red-500 hover:underline"
        @click="emit('deletar', tecnico.id)"
      >
        Deletar
      </button>
    </div>
  </div>
</template>
