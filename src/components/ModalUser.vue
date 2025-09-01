<template>
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div class="bg-white rounded-xl shadow-lg w-full max-w-md p-8 relative">
            <form @submit.prevent="onSubmit" autocomplete="off">
                <h2 class="text-2xl font-bold text-fuchsia-600 mb-6">{{ title }}</h2>
                <input v-model="form.username" type="text" class="w-full mb-3" placeholder="Nome de usuário" required />
                <input v-model="form.email" type="email" class="w-full mb-3" placeholder="Email" required />
                <input v-model="form.password" type="password" class="w-full mb-3" placeholder="Senha" required />
                <label class="block text-sm font-medium text-gray-700 mb-1" for="tipo-acesso-select">Tipo de acesso</label>
                <select id="tipo-acesso-select" v-model="form.tipo" class="w-full mb-3 border border-gray-200 rounded-lg focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 transition">
                    <option value="" disabled selected hidden>Selecione o tipo de acesso</option>
                    <option v-for="tipo in tiposAcesso" :key="tipo.id" :value="tipo.id">
                        {{ tipo.descricao }}
                    </option>
                </select>
                <button type="submit" class="btn-gradient w-full py-2 rounded-lg font-semibold transition">
                    <i class="fas fa-user-plus mr-2"></i>
                    {{ submitLabel || 'Registrar' }}
                </button>
            </form>
            <button class="absolute top-4 right-4 text-gray-400 hover:text-fuchsia-600 text-xl" @click="onClose">
                <i class="fas fa-times"></i>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    show: boolean
    form: any
    tiposAcesso: Array<any>
    title?: string
    submitLabel?: string
}>()
const emit = defineEmits(['close', 'submit'])

function onClose() {
    emit('close')
}
function onSubmit() {
    emit('submit', props.form)
}
</script>