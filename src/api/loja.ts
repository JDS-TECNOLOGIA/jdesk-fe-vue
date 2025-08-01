const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export async function fetchLojas() {
  const res = await fetch(`${API_BASE}/lojas/list/`)
  return await res.json()
}

export async function fetchLojasSimple() {
  const res = await fetch(`${API_BASE}/lojas/simple/`)
  return await res.json()
}

export async function createLoja(payload: any) {
  await fetch(`${API_BASE}/lojas/create/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function updateLoja(id: number, payload: any) {
  await fetch(`${API_BASE}/lojas/up/${id}/`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function fetchLoja(id: number) {
  const res = await fetch(`${API_BASE}/lojas/${id}/`)
  return await res.json()
}

export async function deleteLoja(id: number) {
  await fetch(`${API_BASE}/lojas/delete/${id}/`, {
    method: 'DELETE'
  })
}

export async function checkCNPJ(payload: any) {
  const res = await fetch(`${API_BASE}/lojas/check-cnpj/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return await res.json()
}