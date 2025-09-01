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
  const token = localStorage.getItem('accessToken')
  const res = await fetch(`${API_BASE}/chamados/up/${id}/`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Erro ao atualizar chamado')
  return await res.json()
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
  const token = localStorage.getItem('accessToken')
  const res = await fetch(`${API_BASE}/localizacoes/create/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Erro ao enviar localização')
  return await res.json()
}

export async function aceitarChamado(id: number) {
  const token = localStorage.getItem('accessToken')
  const res = await fetch(`${API_BASE}/chamados/aceitar/${id}/`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ aceito: true })
  })
  if (!res.ok) throw new Error('Erro ao aceitar chamado')
  return await res.json()
}

export async function rejeitarChamado(id: number) {
  const token = localStorage.getItem('accessToken')
  const res = await fetch(`${API_BASE}/chamados/up/${id}/`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ aceito: false, status: 3 })
  })
  if (!res.ok) throw new Error('Erro ao rejeitar chamado')
  return await res.json()
}

export async function fetchRotaChamado(id: number) {
  const res = await fetch(`${API_BASE}/rota/chamado/${id}/`)
  return await res.json()
}

export async function fetchTiposServico() {
  const res = await fetch(`${API_BASE}/tipos-servico/`)
  return await res.json()
}