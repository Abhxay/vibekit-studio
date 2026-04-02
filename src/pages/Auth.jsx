import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../utils/auth'

export default function Auth({ mode }) {
  const isLogin = mode === 'login'
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (isLogin) await login(email, password)
      else await signup(email, password)
      navigate('/app')
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: 'var(--app-bg)' }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-10 group">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-black"
          style={{ background: 'linear-gradient(135deg, var(--cyan), var(--blue))' }}
        >
          V
        </div>
        <span
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: 'Bricolage Grotesque', color: 'var(--ink-900)' }}
        >
          VibeKit<span style={{ color: 'var(--cyan)' }}>.</span>
        </span>
      </Link>

      <div
        className="w-full max-w-sm rounded-2xl p-8"
        style={{
          background: 'var(--app-surface)',
          border: '1px solid var(--app-border)',
          boxShadow: '0 8px 40px rgba(6,182,212,.08), 0 2px 8px rgba(14,41,75,.06)',
        }}
      >
        <h1
          className="text-2xl font-bold mb-1"
          style={{ fontFamily: 'Bricolage Grotesque', color: 'var(--ink-900)' }}
        >
          {isLogin ? 'Welcome back' : 'Create account'}
        </h1>
        <p className="text-sm mb-7" style={{ color: 'var(--ink-300)' }}>
          {isLogin ? "Sign in to your VibeKit workspace." : "Start building beautiful mini-sites."}
        </p>

        {error && (
          <div
            className="mb-5 px-4 py-3 rounded-xl text-sm"
            style={{ background: 'var(--red-light)', color: 'var(--red-dark)', border: '1px solid #fecaca' }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="label">Email address</label>
            <input
              type="email"
              className="input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div>
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              placeholder={isLogin ? '••••••••' : 'Min. 6 characters'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full justify-center py-3 mt-1"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                {isLogin ? 'Signing in…' : 'Creating account…'}
              </span>
            ) : (
              isLogin ? 'Sign in' : 'Create account'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--ink-300)' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Link
            to={isLogin ? '/signup' : '/login'}
            className="font-semibold"
            style={{ color: 'var(--cyan-dark)' }}
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </Link>
        </p>
      </div>
    </div>
  )
}
