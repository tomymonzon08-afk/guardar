const API_BASE = '/api/v1'

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' }

  if (auth) {
    const token = localStorage.getItem('token')
    if (token) headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  })

  const data = await res.json()

  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Error en la petición')
  }

  return data
}

export const authApi = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  register: (nombre, email, password) =>
    request('/auth/register', { method: 'POST', body: { nombre, email, password } })
}

export const usuariosApi = {
  obtenerPorId: (id) => request(`/usuarios/${id}`, { auth: true })
}
