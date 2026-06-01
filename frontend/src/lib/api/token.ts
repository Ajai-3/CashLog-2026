const TOKEN_KEY = 'cashlog_token'
const USER_KEY = 'cashlog_auth'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function getStoredUser(): { id: string; name: string; email: string } | null {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? (JSON.parse(raw) as { id: string; name: string; email: string }) : null
}

export function setStoredUser(user: { id: string; name: string; email: string } | null) {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
  else localStorage.removeItem(USER_KEY)
}

export function clearAuthStorage() {
  setToken(null)
  setStoredUser(null)
}
