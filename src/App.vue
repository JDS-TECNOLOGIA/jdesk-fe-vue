<template>
  <div class="fixed inset-0 z-0 bg-gradient-to-br from-fuchsia-50 to-pink-50 overflow-hidden">
    <!-- Elementos decorativos globais -->
    <div class="absolute w-64 h-64 top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-fuchsia-400/15 to-violet-500/15"></div>
    <div class="absolute w-96 h-96 bottom-0 right-0 translate-x-1/3 translate-y-1/3 rounded-full bg-gradient-to-br from-fuchsia-400/15 to-violet-500/15"></div>
  </div>
  <div class="relative min-h-screen flex font-['Poppins'] p-4 z-10">
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Login from './pages/Login.vue'
import Dashboard from '@/pages/Dashboard.vue'
import Relatorios from '@/pages/Relatorios.vue'
import Sidebar from '@/components/Sidebar.vue'

const currentPage = ref('login')
const currentTab = ref('inicio')
const sidebarOpen = ref(false)

function goToDashboard() {
  currentPage.value = 'dashboard'
}
</script>