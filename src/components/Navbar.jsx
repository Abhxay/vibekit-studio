import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../utils/auth'

export default function Navbar({ minimal = false }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <nav
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        background: 'rgba(240,248,255,0.85)',
        borderColor: 'var(--app-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black"
            style={{ background: 'linear-gradient(135deg, var(--cyan), var(--blue))' }}
          >
            V
          </div>
          <span
            className="text-base font-bold tracking-tight"
            style={{ fontFamily: 'Bricolage Grotesque', color: 'var(--ink-900)' }}
          >
            VibeKit<span style={{ color: 'var(--cyan)' }}>.</span>
          </span>
        </Link>

        {/* Right side */}
        {!minimal && (
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <Link to="/app" className="btn-ghost text-xs px-3 py-1.5">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn-ghost text-xs px-3 py-1.5">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-xs px-3 py-1.5 hidden sm:inline-flex">
                  Sign in
                </Link>
                <Link to="/signup" className="btn-primary text-xs px-4 py-2">
                  Get started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
