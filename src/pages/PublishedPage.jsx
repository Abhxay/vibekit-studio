import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { publicApi } from '../utils/api'
import PageRenderer from '../components/PageRenderer'

export default function PublishedPage() {
  const { slug } = useParams()
  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    publicApi.getPage(slug)
      .then((data) => setPage(data.page))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))

    // Track view (fire-and-forget)
    publicApi.trackView(slug).catch(() => {})
  }, [slug])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--app-bg)' }}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: 'var(--cyan)', borderTopColor: 'transparent' }} />
        <p className="text-sm" style={{ color: 'var(--ink-300)' }}>Loading page…</p>
      </div>
    </div>
  )

  if (notFound) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4" style={{ background: 'var(--app-bg)' }}>
      <div className="text-6xl mb-4">🌫</div>
      <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Bricolage Grotesque' }}>Page not found</h1>
      <p className="mb-8" style={{ color: 'var(--ink-500)' }}>
        This page doesn't exist or hasn't been published yet.
      </p>
      <Link to="/" className="btn-primary">← Back to VibeKit</Link>
    </div>
  )

  return (
    <>
      <PageRenderer page={page} isPreview={false} />
      {/* Subtle "Made with VibeKit" badge */}
      <div
        className="fixed bottom-4 right-4 z-50"
        style={{ pointerEvents: 'none' }}
      >
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur"
          style={{
            background: 'rgba(255,255,255,0.9)',
            color: 'var(--ink-700)',
            border: '1px solid var(--app-border)',
            pointerEvents: 'auto',
            boxShadow: '0 2px 8px rgba(14,41,75,.1)',
            fontFamily: 'Bricolage Grotesque',
          }}
        >
          <span
            className="w-4 h-4 rounded flex items-center justify-center text-white text-xs font-black"
            style={{ background: 'linear-gradient(135deg, var(--cyan), var(--blue))' }}
          >
            V
          </span>
          VibeKit Studio
        </a>
      </div>
    </>
  )
}
