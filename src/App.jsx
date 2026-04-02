import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './utils/auth'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'
import PublishedPage from './pages/PublishedPage'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm" style={{ color: 'var(--ink-300)' }}>Loading…</p>
      </div>
    </div>
  )
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/signup" element={<Auth mode="signup" />} />
      <Route path="/app" element={<Protected><Dashboard /></Protected>} />
      <Route path="/app/edit/:id" element={<Protected><Editor /></Protected>} />
      <Route path="/p/:slug" element={<PublishedPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
