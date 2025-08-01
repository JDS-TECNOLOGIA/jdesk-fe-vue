const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export async function registerUser(payload: any) {
  const res = await fetch(`${API_BASE}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Erro ao registrar usuário')
  return await res.json()
}

export async function loginUser(payload: any) {
  const res = await fetch(`${API_BASE}/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Erro ao fazer login')
  return await res.json()
}

export async function firebaseLogin(payload: any) {
  const res = await fetch(`${API_BASE}/firebase-login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Erro ao fazer login com Firebase')
  return await res.json()
}

export async function deleteUser(email: string) {
  const res = await fetch(`${API_BASE}/user/delete/${email}/`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error('Erro ao deletar usuário')
  return await res.json()
}

export async function fetchTiposAcesso() {
  const res = await fetch(`${API_BASE}/tipos-acesso/`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
  })
  if (!res.ok) throw new Error('Erro ao buscar tipos de acesso')
  return await res.json()
}