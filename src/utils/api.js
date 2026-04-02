// Central API client for VibeKit Studio
// All requests go to /api/* which Netlify redirects to functions

const BASE = '/api'

async function request(path, options = {}) {
  const token = localStorage.getItem('vk_token')

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.error || `Request failed: ${res.status}`)
  }

  return data
}

// ─── Auth ───────────────────────────────────────────
export const auth = {
  signup: (email, password) =>
    request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () => request('/auth/logout', { method: 'POST' }),

  me: () => request('/auth/me'),
}

// ─── Pages (authenticated) ───────────────────────────
export const pages = {
  list: () => request('/pages'),

  create: (data) =>
    request('/pages', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  get: (id) => request(`/pages/${id}`),

  update: (id, data) =>
    request(`/pages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  publish: (id) =>
    request(`/pages/${id}/publish`, { method: 'POST' }),

  unpublish: (id) =>
    request(`/pages/${id}/unpublish`, { method: 'POST' }),

  duplicate: (id) =>
    request(`/pages/${id}/duplicate`, { method: 'POST' }),

  delete: (id) =>
    request(`/pages/${id}`, { method: 'DELETE' }),
}

// ─── Public ─────────────────────────────────────────
export const publicApi = {
  getPage: (slug) => request(`/public/pages/${slug}`),

  trackView: (slug) =>
    request(`/public/pages/${slug}/view`, { method: 'POST' }),

  contact: (slug, data) =>
    request(`/public/pages/${slug}/contact`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
}
