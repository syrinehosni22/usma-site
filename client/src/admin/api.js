// Petit client pour l'API admin (jeton gardé dans la session du navigateur)
const KEY = 'usma-admin-token'

export const getToken = () => {
  try { return sessionStorage.getItem(KEY) } catch { return null }
}
export const setToken = (t) => {
  try { t ? sessionStorage.setItem(KEY, t) : sessionStorage.removeItem(KEY) } catch { /* ignore */ }
}

export class AuthError extends Error {}

export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api/admin${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken() || ''}`
    },
    body: body ? JSON.stringify(body) : undefined
  })
  const data = await res.json().catch(() => ({}))
  if (res.status === 401) throw new AuthError(data.error || 'Session expirée')
  if (!res.ok) throw new Error(data.error || 'Erreur serveur')
  return data
}

export async function login(password) {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Connexion impossible')
  setToken(data.token)
  return data
}
