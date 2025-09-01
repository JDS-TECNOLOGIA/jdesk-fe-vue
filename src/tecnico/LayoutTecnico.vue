<template>
  <div class="flex min-h-screen bg-gray-100 font-sans">
    <!-- Sidebar -->
    <SidebarTecnico
      :class="[
        isDesktop ? 'static w-64 bg-white shadow-lg h-full' : 'fixed z-40 inset-y-0 left-0 w-64 bg-white shadow-lg transition-transform duration-300',
        !isDesktop && (sidebarOpen ? 'translate-x-0' : '-translate-x-full'),
        'md:block'
      ]"
      v-show="sidebarOpen || isDesktop"
      @close="sidebarOpen = false"
    />

    <!-- Overlay for mobile -->
    <div v-if="sidebarOpen && !isDesktop" class="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden" @click="sidebarOpen = false"></div>

    <!-- Main Content -->
    <main class="flex-1 p-4 md:p-8 transition-all duration-300 bg-gradient-to-br from-fuchsia-50 via-fuchsia-100 to-white">
      <!-- Header com botão de menu -->
      <div class="flex items-center gap-4 mb-6">
        <button class="text-primary md:hidden" @click="sidebarOpen = true">
          <i class="fas fa-bars text-2xl"></i>
        </button>
        <slot name="header"></slot>
      </div>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SidebarTecnico from '@/tecnico/components/SidebarTecnico.vue'

const sidebarOpen = ref(false)
const isDesktop = ref(window.innerWidth >= 768)

function handleResize() {
  isDesktop.value = window.innerWidth >= 768
  if (isDesktop.value) sidebarOpen.value = true
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  handleResize()
})
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* Ajuste para esconder o sidebar no mobile */
</style>
