const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export async function fetchChamados() {
  const res = await fetch(`${API_BASE}/chamados/list/`)
  return await res.json()
}

export async function fetchChamadosHome() {
  const res = await fetch(`${API_BASE}/chamados/list/home/`)
  return await res.json()
}

export async function createChamado(payload: any) {
  await fetch(`${API_BASE}/chamados/create/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function updateChamado(id: number, payload: any) {
  await fetch(`${API_BASE}/chamados/up/${id}/`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function fetchChamado(id: number) {
  const res = await fetch(`${API_BASE}/chamados/${id}/`)
  return await res.json()
}

export async function deleteChamado(id: number) {
  await fetch(`${API_BASE}/chamados/delete/${id}/`, {
    method: 'DELETE'
  })
}

export async function finalizarChamado(id: number) {
  await fetch(`${API_BASE}/chamados/finalizar/${id}/`, {
    method: 'POST'
  })
}

export async function uploadImagemChamado(formData: FormData) {
  await fetch(`${API_BASE}/chamados/upload-imagem/`, {
    method: 'POST',
    body: formData
  })
}

export async function createLocalizacao(payload: any) {
  await fetch(`${API_BASE}/localizacoes/create/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function aceitarChamado(id: number) {
  await fetch(`${API_BASE}/chamados/aceitar/${id}/`, {
    method: 'POST'
  })
}

export async function fetchRotaChamado(id: number) {
  const res = await fetch(`${API_BASE}/rota/chamado/${id}/`)
  return await res.json()
}

export async function fetchTiposServico() {
  const res = await fetch(`${API_BASE}/tipos-servico/`)
  return await res.json()
}