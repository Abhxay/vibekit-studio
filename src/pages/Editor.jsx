import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { pages } from '../utils/api'
import { generateSlug } from '../themes/defaultContent'
import ThemePicker from '../components/ThemePicker'
import PageRenderer from '../components/PageRenderer'

const VIEWPORTS = [
  { key: 'desktop', label: 'Desktop', width: '100%', icon: '🖥' },
  { key: 'tablet', label: 'Tablet', width: '768px', icon: '📱' },
  { key: 'mobile', label: 'Mobile', width: '390px', icon: '📲' },
]

/* ── Mini section editors ── */

function HeroEditor({ data, onChange }) {
  const u = (field, val) => onChange({ ...data, [field]: val })
  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="label">Headline</label>
        <input className="input text-sm" value={data.title || ''} onChange={(e) => u('title', e.target.value)} placeholder="Your headline" />
      </div>
      <div>
        <label className="label">Subtitle</label>
        <textarea className="input text-sm" style={{ minHeight: 72, resize: 'vertical' }} value={data.subtitle || ''} onChange={(e) => u('subtitle', e.target.value)} placeholder="A compelling subtitle" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="label">Button text</label>
          <input className="input text-sm" value={data.btnText || ''} onChange={(e) => u('btnText', e.target.value)} placeholder="Get Started" />
        </div>
        <div>
          <label className="label">Button URL</label>
          <input className="input text-sm" value={data.btnUrl || ''} onChange={(e) => u('btnUrl', e.target.value)} placeholder="#contact" />
        </div>
      </div>
    </div>
  )
}

function FeaturesEditor({ data, onChange }) {
  const items = data.items || []
  const addItem = () => {
    if (items.length >= 6) return
    onChange({ ...data, items: [...items, { id: Date.now().toString(), title: 'Feature', description: 'Short description.' }] })
  }
  const removeItem = (id) => onChange({ ...data, items: items.filter((i) => i.id !== id) })
  const updateItem = (id, field, val) =>
    onChange({ ...data, items: items.map((i) => i.id === id ? { ...i, [field]: val } : i) })

  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="label">Section heading</label>
        <input className="input text-sm" value={data.heading || ''} onChange={(e) => onChange({ ...data, heading: e.target.value })} placeholder="What We Offer" />
      </div>
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div key={item.id} className="p-3 rounded-xl" style={{ background: 'var(--app-bg-alt)', border: '1px solid var(--app-border)' }}>
            <div className="flex items-center justify-between mb-2">
              <input className="input text-xs py-1.5 px-2 flex-1 mr-2" value={item.title} onChange={(e) => updateItem(item.id, 'title', e.target.value)} placeholder="Feature title" />
              <button onClick={() => removeItem(item.id)} className="text-xs" style={{ color: 'var(--red)' }}>✕</button>
            </div>
            <textarea className="input text-xs py-1.5 px-2 w-full" style={{ minHeight: 52, resize: 'none' }} value={item.description} onChange={(e) => updateItem(item.id, 'description', e.target.value)} placeholder="Short description" />
          </div>
        ))}
      </div>
      {items.length < 6 && (
        <button onClick={addItem} className="btn-ghost text-xs w-full py-2">+ Add feature</button>
      )}
    </div>
  )
}

function GalleryEditor({ data, onChange }) {
  const images = data.images || []
  const addImage = () => {
    if (images.length >= 8) return
    onChange({ ...data, images: [...images, { id: Date.now().toString(), url: '', alt: '' }] })
  }
  const removeImage = (id) => onChange({ ...data, images: images.filter((i) => i.id !== id) })
  const updateImage = (id, field, val) =>
    onChange({ ...data, images: images.map((i) => i.id === id ? { ...i, [field]: val } : i) })

  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="label">Section heading</label>
        <input className="input text-sm" value={data.heading || ''} onChange={(e) => onChange({ ...data, heading: e.target.value })} placeholder="Gallery" />
      </div>
      <div className="flex flex-col gap-2">
        {images.map((img) => (
          <div key={img.id} className="flex gap-2 items-center">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0" style={{ background: 'var(--app-bg-alt)', border: '1px solid var(--app-border)' }}>
              {img.url && <img src={img.url} alt="" className="w-full h-full object-cover" onError={(e) => (e.target.style.display = 'none')} />}
            </div>
            <input className="input text-xs py-1.5 px-2 flex-1" value={img.url} onChange={(e) => updateImage(img.id, 'url', e.target.value)} placeholder="https://image-url.com/photo.jpg" />
            <button onClick={() => removeImage(img.id)} className="text-xs flex-shrink-0" style={{ color: 'var(--red)' }}>✕</button>
          </div>
        ))}
      </div>
      {images.length < 8 && (
        <button onClick={addImage} className="btn-ghost text-xs w-full py-2">+ Add image</button>
      )}
    </div>
  )
}

function ContactEditor({ data, onChange }) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="label">Heading</label>
        <input className="input text-sm" value={data.heading || ''} onChange={(e) => onChange({ ...data, heading: e.target.value })} placeholder="Get in Touch" />
      </div>
      <div>
        <label className="label">Subheading</label>
        <textarea className="input text-sm" style={{ minHeight: 60, resize: 'vertical' }} value={data.subheading || ''} onChange={(e) => onChange({ ...data, subheading: e.target.value })} placeholder="Drop me a message below." />
      </div>
    </div>
  )
}

const SECTION_EDITORS = {
  hero: { label: 'Hero', icon: '🦸', Editor: HeroEditor },
  features: { label: 'Features', icon: '✦', Editor: FeaturesEditor },
  gallery: { label: 'Gallery', icon: '🖼', Editor: GalleryEditor },
  contact: { label: 'Contact', icon: '✉️', Editor: ContactEditor },
}

export default function Editor() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState('idle') // idle | saved | error
  const [viewport, setViewport] = useState('desktop')
  const [activeSection, setActiveSection] = useState('hero')
  const [publishing, setPublishing] = useState(false)
  const [sidebarTab, setSidebarTab] = useState('content') // content | theme | settings

  const saveTimeout = useRef(null)

  useEffect(() => {
    pages.get(id)
      .then((data) => setPage(data.page))
      .catch(() => navigate('/app'))
      .finally(() => setLoading(false))
  }, [id])

  const autoSave = useCallback(async (updatedPage) => {
    clearTimeout(saveTimeout.current)
    saveTimeout.current = setTimeout(async () => {
      setSaving(true)
      try {
        await pages.update(updatedPage.id, {
          title: updatedPage.title,
          slug: updatedPage.slug,
          theme: updatedPage.theme,
          content: updatedPage.content,
        })
        setSaveStatus('saved')
        setTimeout(() => setSaveStatus('idle'), 2000)
      } catch {
        setSaveStatus('error')
      } finally {
        setSaving(false)
      }
    }, 1200)
  }, [])

  const updatePage = (updates) => {
    const updated = { ...page, ...updates }
    setPage(updated)
    autoSave(updated)
  }

  const updateContent = (section, data) => {
    const updated = {
      ...page,
      content: { ...page.content, [section]: data },
    }
    setPage(updated)
    autoSave(updated)
  }

  const moveSection = (key, dir) => {
    const order = [...(page.content.sectionOrder || [])]
    const idx = order.indexOf(key)
    if (idx < 0) return
    const newIdx = idx + dir
    if (newIdx < 0 || newIdx >= order.length) return
    ;[order[idx], order[newIdx]] = [order[newIdx], order[idx]]
    updateContent('sectionOrder', order)
  }

  const handlePublish = async () => {
    setPublishing(true)
    try {
      const fn = page.status === 'published' ? pages.unpublish : pages.publish
      const data = await fn(page.id)
      setPage(data.page)
    } finally {
      setPublishing(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--app-bg)' }}>
      <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: 'var(--cyan)', borderTopColor: 'transparent' }} />
    </div>
  )

  const sectionOrder = page.content?.sectionOrder || ['hero', 'features', 'gallery', 'contact']
  const currentVP = VIEWPORTS.find((v) => v.key === viewport)
  const isPublished = page.status === 'published'

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: 'var(--app-bg)' }}>
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 h-12 flex-shrink-0 border-b"
        style={{ background: 'var(--app-surface)', borderColor: 'var(--app-border)' }}
      >
        <div className="flex items-center gap-3">
          <Link to="/app" className="text-xs" style={{ color: 'var(--ink-300)' }}>← Dashboard</Link>
          <span style={{ color: 'var(--app-border)' }}>|</span>
          <span className="text-sm font-semibold truncate max-w-32 sm:max-w-none" style={{ fontFamily: 'Bricolage Grotesque', color: 'var(--ink-900)' }}>
            {page.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Save status */}
          <span className="text-xs hidden sm:block" style={{ color: saving ? 'var(--cyan)' : saveStatus === 'saved' ? 'var(--success)' : saveStatus === 'error' ? 'var(--red)' : 'var(--ink-300)' }}>
            {saving ? 'Saving…' : saveStatus === 'saved' ? '✓ Saved' : saveStatus === 'error' ? 'Save failed' : 'Auto-save on'}
          </span>

          {/* Viewport toggle */}
          <div className="hidden sm:flex border rounded-lg overflow-hidden" style={{ borderColor: 'var(--app-border)' }}>
            {VIEWPORTS.map((vp) => (
              <button
                key={vp.key}
                onClick={() => setViewport(vp.key)}
                className="px-2.5 py-1 text-xs transition-all"
                title={vp.label}
                style={{
                  background: viewport === vp.key ? 'var(--cyan)' : 'transparent',
                  color: viewport === vp.key ? '#fff' : 'var(--ink-300)',
                }}
              >
                {vp.icon}
              </button>
            ))}
          </div>

          {/* Publish */}
          <button
            onClick={handlePublish}
            disabled={publishing}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: isPublished ? 'var(--red-light)' : 'linear-gradient(135deg, var(--cyan), var(--blue))',
              color: isPublished ? 'var(--red)' : '#fff',
            }}
          >
            {publishing ? '…' : isPublished ? 'Unpublish' : 'Publish ↗'}
          </button>

          {isPublished && (
            <a
              href={`/p/${page.slug}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg"
              style={{ background: 'var(--app-bg-alt)', color: 'var(--cyan-dark)', border: '1px solid var(--app-border)' }}
            >
              View ↗
            </a>
          )}
        </div>
      </div>

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className="w-72 flex-shrink-0 border-r flex flex-col overflow-hidden"
          style={{ background: 'var(--app-surface)', borderColor: 'var(--app-border)' }}
        >
          {/* Sidebar tabs */}
          <div className="flex border-b" style={{ borderColor: 'var(--app-border)' }}>
            {[
              { key: 'content', label: 'Content' },
              { key: 'theme', label: 'Theme' },
              { key: 'settings', label: 'Settings' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSidebarTab(tab.key)}
                className="flex-1 py-2.5 text-xs font-semibold transition-all border-b-2"
                style={{
                  fontFamily: 'Bricolage Grotesque',
                  borderColor: sidebarTab === tab.key ? 'var(--cyan)' : 'transparent',
                  color: sidebarTab === tab.key ? 'var(--cyan-dark)' : 'var(--ink-300)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {/* ── Content tab ── */}
            {sidebarTab === 'content' && (
              <div className="flex flex-col gap-2">
                {/* Section order */}
                <div className="mb-2">
                  <p className="label mb-2">Sections</p>
                  {sectionOrder.map((key, i) => {
                    const meta = SECTION_EDITORS[key]
                    if (!meta) return null
                    return (
                      <div
                        key={key}
                        className="flex items-center gap-2 mb-1"
                      >
                        <button
                          onClick={() => setActiveSection(key)}
                          className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all text-left"
                          style={{
                            background: activeSection === key ? 'var(--cyan-light)' : 'var(--app-bg-alt)',
                            color: activeSection === key ? 'var(--cyan-dark)' : 'var(--ink-500)',
                            border: `1px solid ${activeSection === key ? 'var(--cyan)' : 'var(--app-border)'}`,
                          }}
                        >
                          <span>{meta.icon}</span> {meta.label}
                        </button>
                        <div className="flex flex-col gap-0.5">
                          <button onClick={() => moveSection(key, -1)} disabled={i === 0} className="text-xs leading-none px-1" style={{ color: 'var(--ink-300)' }}>▲</button>
                          <button onClick={() => moveSection(key, 1)} disabled={i === sectionOrder.length - 1} className="text-xs leading-none px-1" style={{ color: 'var(--ink-300)' }}>▼</button>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Active section editor */}
                {activeSection && SECTION_EDITORS[activeSection] && (() => {
                  const { Editor: SectionEditor } = SECTION_EDITORS[activeSection]
                  return (
                    <div className="rounded-xl p-3" style={{ background: 'var(--app-bg-alt)', border: '1px solid var(--app-border)' }}>
                      <p className="label mb-3">{SECTION_EDITORS[activeSection].icon} {SECTION_EDITORS[activeSection].label}</p>
                      <SectionEditor
                        data={page.content?.[activeSection] || {}}
                        onChange={(data) => updateContent(activeSection, data)}
                      />
                    </div>
                  )
                })()}
              </div>
            )}

            {/* ── Theme tab ── */}
            {sidebarTab === 'theme' && (
              <div>
                <p className="label mb-3">Choose a vibe</p>
                <ThemePicker
                  value={page.theme}
                  onChange={(t) => updatePage({ theme: t })}
                />
              </div>
            )}

            {/* ── Settings tab ── */}
            {sidebarTab === 'settings' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="label">Page title</label>
                  <input
                    className="input text-sm"
                    value={page.title}
                    onChange={(e) => {
                      const title = e.target.value
                      if (!page.slugTouched) {
                        updatePage({ title, slug: generateSlug(title) })
                      } else {
                        updatePage({ title })
                      }
                    }}
                  />
                </div>
                <div>
                  <label className="label">URL slug</label>
                  <input
                    className="input text-sm font-mono"
                    value={page.slug}
                    onChange={(e) =>
                      updatePage({
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                        slugTouched: true,
                      })
                    }
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--ink-300)' }}>/p/{page.slug}</p>
                </div>
                <div
                  className="p-3 rounded-xl text-xs"
                  style={{ background: 'var(--app-bg-alt)', color: 'var(--ink-500)', border: '1px solid var(--app-border)' }}
                >
                  <strong>Status:</strong>{' '}
                  <span style={{ color: isPublished ? 'var(--success)' : 'var(--ink-300)' }}>
                    {isPublished ? '● Published' : '○ Draft'}
                  </span>
                  <br />
                  <strong>Views:</strong> {page.view_count || 0}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview area */}
        <div
          className="flex-1 overflow-auto flex flex-col items-center p-4 gap-4"
          style={{ background: '#e8f0fb' }}
        >
          {/* Viewport label */}
          <div className="text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--ink-300)' }}>
            {currentVP.icon} {currentVP.label}
            {viewport !== 'desktop' && <span className="font-mono">({currentVP.width})</span>}
          </div>

          {/* Preview frame */}
          <div
            className="bg-white rounded-2xl overflow-hidden shadow-xl transition-all duration-300 flex-shrink-0"
            style={{
              width: currentVP.width,
              maxWidth: '100%',
              minHeight: '80vh',
              boxShadow: '0 8px 40px rgba(14,41,75,.12)',
            }}
          >
            <PageRenderer page={page} isPreview={true} />
          </div>
        </div>
      </div>
    </div>
  )
}
