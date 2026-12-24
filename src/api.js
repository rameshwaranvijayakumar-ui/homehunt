const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('homehunt-token')
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Token ${token}`

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) {
    const message = data ? Object.values(data).flat().join(' ') : ''
    throw new Error(message || `Server error (${res.status})`)
  }
  return data
}