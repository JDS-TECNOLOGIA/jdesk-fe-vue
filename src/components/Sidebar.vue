<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

const props = defineProps<{ 
  modelValue: boolean
  currentTab: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const closeSidebar = () => emit('update:modelValue', false)
</script>

<template>
  <div>
    <!-- Overlay -->
    <div
      class="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden"
      v-if="modelValue"
      @click="closeSidebar"
    ></div>

    <!-- Sidebar -->
    <aside
      :class="[
      'fixed z-40 top-0 left-0 h-full w-64 bg-gradient-to-b from-fuchsia-300 via-fuchsia-450 to-fuchsia-700 shadow-xl flex flex-col transition-transform duration-300 rounded-tr-3xl rounded-bl-3xl',
      modelValue ? 'translate-x-0' : '-translate-x-full',
      'md:static md:translate-x-0'
    ]"
    >
      <div class="flex items-center justify-center h-20 border-b border-fuchsia-400">
        <img src="@/assets/img/encanta.png" alt="Logo" class="w-50 h-50 object-contain" />
      </div>
      <nav class="flex-1 py-6 space-y-2">
        <button
          class="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-white hover:bg-fuchsia-600 transition"
          :class="{'bg-fuchsia-800': currentTab === 'inicio'}"
          @click="$emit('update:currentTab', 'inicio')"
        >
          <i class="fas fa-home"></i>
          Início
        </button>
        <button
          class="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-white hover:bg-fuchsia-600 transition"
          :class="{'bg-fuchsia-800': currentTab === 'relatorios'}"
          @click="$emit('update:currentTab', 'relatorios')"
        >
          <i class="fas fa-chart-bar"></i>
          Relatórios
        </button>
        <div class="border-t border-fuchsia-400 my-4"></div>
        <button
          class="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-white hover:bg-fuchsia-600 transition"
          @click="$emit('logout')"
        >
          <i class="fas fa-sign-out-alt"></i>
          Sair
        </button>
      </nav>
    </aside>
  </div>
</template>

<style scoped>
/* Opcional: ajuste para overlay mobile */
@media (max-width: 768px) {
  aside {
    width: 80vw;
    min-width: 220px;
    max-width: 320px;
  }
}
</style>
