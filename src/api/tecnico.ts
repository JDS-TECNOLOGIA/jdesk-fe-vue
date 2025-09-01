const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

// Funções para cada rota do técnico
async function fetchTecnicos() {
  const res = await fetch(`${API_BASE}/tecnico/list/`)
  return await res.json()
}

async function createTecnico(payload: any) {
  await fetch(`${API_BASE}/tecnico/create/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

async function updateTecnico(id: number, payload: any) {
  await fetch(`${API_BASE}/tecnico/up/${id}/`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

async function deleteTecnico(id: number) {
  await fetch(`${API_BASE}/tecnico/delete/${id}/`, {
    method: 'DELETE'
  })
}

async function fetchTecnicoDetail(id: number) {
  const res = await fetch(`${API_BASE}/tecnico/${id}/`)
  return await res.json()
}

async function checkCPF(cpf: string) {
  const res = await fetch(`${API_BASE}/tecnico/check-cpf/?cpf=${encodeURIComponent(cpf)}`)
  return await res.json()
}

async function fetchTecnicosSimple() {
  const res = await fetch(`${API_BASE}/tecnico/simple/`)
  return await res.json()
}

async function fetchTecnicoProfile(token: string) {
  const res = await fetch(`${API_BASE}/tecnico/profile/`, {
    headers: { 'Authorization': `Bearer ${token}` }
  })
  return await res.json()
}

// Export elegante agrupando as funções
export const TecnicoAPI = {
  fetchTecnicos,
  createTecnico,
  updateTecnico,
  deleteTecnico,
  fetchTecnicoDetail,
  checkCPF,
  fetchTecnicosSimple,
  fetchTecnicoProfile
}

// Para retrocompatibilidade
export { fetchTecnicos, createTecnico, updateTecnico, deleteTecnico }