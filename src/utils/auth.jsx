import { createContext, useContext, useState, useEffect } from 'react'
import { auth } from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    auth.me()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const data = await auth.login(email, password)
    if (data.token) localStorage.setItem('vk_token', data.token)
    setUser(data.user)
    return data
  }

  const signup = async (email, password) => {
    const data = await auth.signup(email, password)
    if (data.token) localStorage.setItem('vk_token', data.token)
    setUser(data.user)
    return data
  }

  const logout = async () => {
    await auth.logout().catch(() => {})
    localStorage.removeItem('vk_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
