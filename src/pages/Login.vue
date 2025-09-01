<template>
  <div class="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-fuchsia-50 to-pink-50 font-['Poppins'] p-4">
    <!-- Logo -->
    <div class="flex items-center justify-center w-full md:w-1/2 bg-transparent p-6 md:p-10 mb-8 md:mb-0">
      <img src="../assets/img/encanta.png" alt="Logo Encanta" class="max-w-xs w-full object-contain" />
    </div>
    <!-- Formulário -->
    <div class="flex flex-col justify-center w-full md:w-1/2 bg-white rounded-xl shadow p-6 md:p-8">
      <div class="mb-8 text-center">
        <p class="text-gray-600 text-lg">Bem vindo, faça o login para acessar sua conta</p>
      </div>
      <form @submit.prevent="onSubmit">
        <div class="mb-6">
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input v-model="email" type="email" id="email"
            class="w-full px-4 py-3 rounded-lg text-gray-700 border border-gray-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition bg-gray-100"
            placeholder="your@email.com" required />
        </div>
        <div class="mb-6">
          <div class="flex justify-between items-center mb-2">
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <a href="#" class="text-sm text-indigo-600 hover:text-indigo-800">Forgot Password?</a>
          </div>
          <input v-model="password" type="password" id="password"
            class="w-full px-4 py-3 rounded-lg text-gray-700 border border-gray-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition bg-gray-100"
            placeholder="••••••••" required />
        </div>
        <div class="mb-6">
          <button type="submit"
            class="w-full py-3 rounded-lg text-white font-medium bg-gradient-to-br from-fuchsia-500 to-violet-500 transition hover:-translate-y-0.5 hover:shadow-lg">
            Sign In
          </button>
        </div>
      </form>
      <div class="relative flex items-center justify-center mb-6">
        <div class="flex-grow h-px bg-gray-200"></div>
        <span class="mx-4 text-sm text-gray-500">or continue with</span>
        <div class="flex-grow h-px bg-gray-200"></div>
      </div>
      <div class="grid grid-cols-3 gap-4 mb-6">
        <button class="flex justify-center items-center py-2 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#EA4335">
            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"/>
          </svg>
        </button>
        <button class="flex justify-center items-center py-2 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M20.9 2H3.1A1.1 1.1 0 0 0 2 3.1v17.8A1.1 1.1 0 0 0 3.1 22h9.58v-7.75h-2.6v-3h2.6V9a3.64 3.64 0 0 1 3.88-4 20.26 20.26 0 0 1 2.33.12v2.7H17.3c-1.26 0-1.5.6-1.5 1.47v1.93h3l-.39 3H15.8V22h5.1a1.1 1.1 0 0 0 1.1-1.1V3.1A1.1 1.1 0 0 0 20.9 2z"/>
          </svg>
        </button>
        <button class="flex justify-center items-center py-2 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#000000">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </button>
      </div>
      <div class="text-center">
        <p class="text-gray-600">
          Don't have an account?
          <a href="#" class="text-indigo-600 font-medium hover:text-indigo-800">Sign Up</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { loginUser } from '../api/user'
import { TecnicoAPI } from '../api/tecnico'

const router = useRouter()
const email = ref('')
const password = ref('')
const erro = ref('')
const emit = defineEmits(['login-success'])

async function onSubmit() {
  erro.value = ''
  try {
    const res = await loginUser({ email: email.value, password: password.value })
    if (res.access && res.refresh) {
      localStorage.setItem('accessToken', res.access)
      localStorage.setItem('refreshToken', res.refresh)
      console.log('Login bem-sucedido:', res.access)
      try {
        const tecnico = await TecnicoAPI.fetchTecnicoProfile(res.access)
        if (tecnico && tecnico.id) {
          localStorage.setItem('userId', tecnico.id)
          router.push('/tecnico')
        } else {
          throw new Error('Não é técnico')
        }
      } catch {
        localStorage.setItem('userEmail', email.value)
        router.push('/dashboard')
      }
    } else {
      erro.value = 'Credenciais inválidas.'
    }
  } catch (e: any) {
    erro.value = e.message || 'Credenciais inválidas'
  }
}
</script>