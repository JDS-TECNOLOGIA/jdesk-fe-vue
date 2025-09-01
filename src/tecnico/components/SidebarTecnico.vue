<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const menu = [
  { name: 'Meus Chamados', icon: 'fa-tasks', path: '/tecnico/meus-chamados' },
  { name: 'Novos Chamados', icon: 'fa-list', path: '/tecnico' },
  { name: 'Perfil', icon: 'fa-user', path: '/tecnico/perfil' },
]

const route = useRoute()
</script>

<template>

  <aside class="w-64 min-h-screen bg-gradient-to-b from-fuchsia-300 via-fuchsia-450 to-fuchsia-700 text-white flex flex-col shadow-xl rounded-tr-3xl rounded-bl-3xl">
    <div class="flex items-center justify-center h-20 border-b border-fuchsia-400 mb-4">
      <img src="@/assets/img/encanta.png" alt="Logo" class="w-50 h-50 object-contain" />
    </div>
    <div class="flex items-center gap-3 mb-6 px-4">
      <i class="fas fa-user-circle text-3xl"></i>
      <div>
        <p class="font-semibold">João Silva</p>
        <p class="text-sm">Técnico Sênior</p>
      </div>
    </div>

    <nav class="flex flex-col gap-3">
      <router-link
        v-for="(item, index) in menu"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white hover:text-primary transition',
          (index === 1 || index === 2) ? 'rounded-r-2xl' : '',
          route.path === item.path ? 'bg-white text-primary font-semibold' : ''
        ]"
      >
        <i :class="`fas ${item.icon}`"></i>
        {{ item.name }}
      </router-link>
    </nav>
  </aside>
</template>
