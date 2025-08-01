const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export async function fetchTecnicos() {
  const res = await fetch(`${API_BASE}/tecnico/list/`)
  return await res.json()
}

export async function createTecnico(payload: any) {
  await fetch(`${API_BASE}/tecnico/create/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function updateTecnico(id: number, payload: any) {
  await fetch(`${API_BASE}/tecnico/up/${id}/`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export async function deleteTecnico(id: number) {
  await fetch(`${API_BASE}/tecnico/delete/${id}/`, {
    method: 'DELETE'
  })
}