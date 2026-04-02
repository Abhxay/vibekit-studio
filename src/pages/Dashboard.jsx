import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { pages } from '../utils/api'
import { useAuth } from '../utils/auth'
import { DEFAULT_PAGE_CONTENT, generateSlug } from '../themes/defaultContent'
import Navbar from '../components/Navbar'

function PageCard({ page, onDelete, onDuplicate }) {
  const navigate = useNavigate()
  const [acting, setActing] = useState(false)

  const doAction = async (fn) => {
    setActing(true)
    try { await fn() } finally { setActing(false) }
  }

  const fmtDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="card-hover p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={page.status === 'published' ? 'badge-published' : 'badge-draft'}>
              <span className={`w-1.5 h-1.5 rounded-full ${page.status === 'published' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
              {page.status === 'published' ? 'Published' : 'Draft'}
            </span>
            <span className="text-xs" style={{ color: 'var(--ink-300)' }}>{fmtDate(page.updated_at)}</span>
          </div>
          <h3
            className="font-bold text-base leading-snug truncate"
            style={{ fontFamily: 'Bricolage Grotesque', color: 'var(--ink-900)' }}
          >
            {page.title}
          </h3>
          <p className="text-xs mt-0.5 font-mono truncate" style={{ color: 'var(--ink-300)' }}>
            /p/{page.slug}
          </p>
        </div>

        {/* Theme dot */}
        <div
          className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center text-xs"
          style={{ background: 'var(--app-bg-alt)', border: '1px solid var(--app-border)' }}
          title={page.theme}
        >
          {({ minimal: '◻', neobrutal: '⚡', darkneon: '🌌', pastel: '🌸', luxury: '✦', retro: '👾' }[page.theme] || '◻')}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--ink-300)' }}>
        <span>👁 {page.view_count || 0} views</span>
        {page.status === 'published' && (
          <a
            href={`/p/${page.slug}`}
            target="_blank"
            rel="noreferrer"
            className="font-semibold"
            style={{ color: 'var(--cyan-dark)' }}
          >
            View live ↗
          </a>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t" style={{ borderColor: 'var(--app-border-2)' }}>
        <button
          onClick={() => navigate(`/app/edit/${page.id}`)}
          className="btn-primary text-xs px-3 py-1.5 flex-1"
        >
          Edit
        </button>
        <button
          onClick={() => doAction(() => onDuplicate(page.id))}
          disabled={acting}
          className="btn-ghost text-xs px-3 py-1.5"
          title="Duplicate"
        >
          ⧉
        </button>
        <button
          onClick={() => doAction(() => onDelete(page.id))}
          disabled={acting}
          className="btn-ghost text-xs px-3 py-1.5"
          style={{ color: 'var(--red)', borderColor: 'var(--red-light)' }}
          title="Delete"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="skeleton h-4 w-20 rounded" />
      <div className="skeleton h-5 w-3/4 rounded" />
      <div className="skeleton h-3 w-1/2 rounded" />
      <div className="skeleton h-8 rounded-xl" />
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const [pageList, setPageList] = useState([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newSlug, setNewSlug] = useState('')
  const [slugTouched, setSlugTouched] = useState(false)
  const [createErr, setCreateErr] = useState('')
  const navigate = useNavigate()

  const fetchPages = async () => {
    try {
      const data = await pages.list()
      setPageList(data.pages || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchPages() }, [])

  // Auto-suggest slug from title
  useEffect(() => {
    if (!slugTouched && newTitle) setNewSlug(generateSlug(newTitle))
  }, [newTitle, slugTouched])

  const handleCreate = async (e) => {
    e.preventDefault()
    setCreateErr('')
    setCreating(true)
    try {
      const data = await pages.create({
        title: newTitle,
        slug: newSlug,
        theme: 'minimal',
        content: DEFAULT_PAGE_CONTENT,
      })
      navigate(`/app/edit/${data.page.id}`)
    } catch (err) {
      setCreateErr(err.message)
    } finally {
      setCreating(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this page? This cannot be undone.')) return
    await pages.delete(id)
    setPageList((prev) => prev.filter((p) => p.id !== id))
  }

  const handleDuplicate = async (id) => {
    const data = await pages.duplicate(id)
    setPageList((prev) => [data.page, ...prev])
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--app-bg)' }}>
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="section-label mb-1">Workspace</div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Bricolage Grotesque' }}>
              My Pages
            </h1>
            <p className="text-sm mt-0.5" style={{ color: 'var(--ink-300)' }}>
              {user?.email}
            </p>
          </div>
          <button onClick={() => setShowCreate(true)} className="btn-primary self-start sm:self-auto">
            + New Page
          </button>
        </div>

        {/* Create modal */}
        {showCreate && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(11,24,41,.5)', backdropFilter: 'blur(4px)' }}
            onClick={(e) => e.target === e.currentTarget && setShowCreate(false)}
          >
            <div
              className="card w-full max-w-md p-6"
              style={{ boxShadow: '0 24px 60px rgba(6,182,212,.12)' }}
            >
              <h2 className="text-xl font-bold mb-5" style={{ fontFamily: 'Bricolage Grotesque' }}>
                Create new page
              </h2>

              {createErr && (
                <div className="mb-4 px-3 py-2 rounded-lg text-sm" style={{ background: 'var(--red-light)', color: 'var(--red-dark)' }}>
                  {createErr}
                </div>
              )}

              <form onSubmit={handleCreate} className="flex flex-col gap-4">
                <div>
                  <label className="label">Page title</label>
                  <input
                    className="input"
                    placeholder="My Awesome Portfolio"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <label className="label">
                    URL slug
                    <span className="ml-1 font-normal" style={{ color: 'var(--ink-300)' }}>
                      (vibekit.app/p/…)
                    </span>
                  </label>
                  <input
                    className="input font-mono"
                    placeholder="my-awesome-portfolio"
                    value={newSlug}
                    onChange={(e) => {
                      setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
                      setSlugTouched(true)
                    }}
                    required
                    pattern="[a-z0-9-]+"
                  />
                </div>

                <div className="flex gap-3 mt-2">
                  <button type="button" onClick={() => setShowCreate(false)} className="btn-ghost flex-1">
                    Cancel
                  </button>
                  <button type="submit" disabled={creating} className="btn-primary flex-1">
                    {creating ? 'Creating…' : 'Create & Edit →'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Page grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : pageList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4"
              style={{ background: 'var(--app-bg-alt)', border: '1px solid var(--app-border)' }}
            >
              ✦
            </div>
            <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'Bricolage Grotesque' }}>
              No pages yet
            </h2>
            <p className="text-sm mb-6" style={{ color: 'var(--ink-300)' }}>
              Create your first page to get started.
            </p>
            <button onClick={() => setShowCreate(true)} className="btn-primary">
              + Create first page
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pageList.map((page) => (
              <PageCard
                key={page.id}
                page={page}
                onDelete={handleDelete}
                onDuplicate={handleDuplicate}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
