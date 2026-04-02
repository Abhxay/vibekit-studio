import { useState } from 'react'
import { publicApi } from '../utils/api'
import { getThemeFontUrl } from '../themes/presets'

/* Inject a theme's Google Fonts into the document */
function useThemeFont(themeId) {
  const url = getThemeFontUrl(themeId)
  if (url && typeof document !== 'undefined') {
    const existing = document.querySelector(`link[data-vk-theme="${themeId}"]`)
    if (!existing) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = url
      link.setAttribute('data-vk-theme', themeId)
      document.head.appendChild(link)
    }
  }
}

/* ── Individual section renderers ── */

function HeroSection({ data, theme }) {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center px-6 py-20 sm:py-28"
      style={{ background: 'var(--vk-bg)' }}
    >
      <div className="max-w-2xl mx-auto">
        <h1
          className="vk-heading text-4xl sm:text-5xl md:text-6xl font-bold mb-5"
          style={{ fontFamily: 'var(--vk-font-heading)' }}
        >
          {data.title || 'Your Headline Here'}
        </h1>
        <p
          className="vk-muted text-lg sm:text-xl mb-8 leading-relaxed"
          style={{ fontFamily: 'var(--vk-font-body)' }}
        >
          {data.subtitle || 'A compelling subtitle goes here.'}
        </p>
        {data.btnText && (
          <a href={data.btnUrl || '#'} className="vk-btn">
            {data.btnText}
          </a>
        )}
      </div>
    </section>
  )
}

function FeaturesSection({ data }) {
  const items = data.items || []
  return (
    <section className="px-6 py-16" style={{ background: 'var(--vk-surface)' }}>
      <div className="max-w-5xl mx-auto">
        {data.heading && (
          <h2
            className="vk-heading text-3xl sm:text-4xl font-bold text-center mb-10"
            style={{ fontFamily: 'var(--vk-font-heading)' }}
          >
            {data.heading}
          </h2>
        )}
        <div className={`grid gap-6 ${items.length <= 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {items.map((item) => (
            <div
              key={item.id}
              className="vk-surface p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <h3
                className="vk-heading text-lg font-bold mb-2"
                style={{ fontFamily: 'var(--vk-font-heading)' }}
              >
                {item.title}
              </h3>
              <p
                className="vk-muted text-sm leading-relaxed"
                style={{ fontFamily: 'var(--vk-font-body)' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GallerySection({ data }) {
  const images = data.images || []
  return (
    <section className="px-6 py-16" style={{ background: 'var(--vk-bg)' }}>
      <div className="max-w-5xl mx-auto">
        {data.heading && (
          <h2
            className="vk-heading text-3xl sm:text-4xl font-bold text-center mb-10"
            style={{ fontFamily: 'var(--vk-font-heading)' }}
          >
            {data.heading}
          </h2>
        )}
        <div className={`grid gap-3 ${images.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
          {images.map((img) => (
            <div
              key={img.id}
              className="aspect-square overflow-hidden"
              style={{ borderRadius: 'var(--vk-radius)', border: '1px solid var(--vk-border)' }}
            >
              <img
                src={img.url}
                alt={img.alt || ''}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection({ data, slug, isPreview }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errMsg, setErrMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isPreview) return
    setStatus('loading')
    try {
      await publicApi.contact(slug, form)
      setStatus('success')
    } catch (err) {
      setErrMsg(err.message)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-6 py-16" style={{ background: 'var(--vk-surface)' }}>
      <div className="max-w-xl mx-auto">
        {data.heading && (
          <h2
            className="vk-heading text-3xl sm:text-4xl font-bold text-center mb-3"
            style={{ fontFamily: 'var(--vk-font-heading)' }}
          >
            {data.heading}
          </h2>
        )}
        {data.subheading && (
          <p className="vk-muted text-center mb-8" style={{ fontFamily: 'var(--vk-font-body)' }}>
            {data.subheading}
          </p>
        )}

        {status === 'success' ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">✉️</div>
            <p className="vk-heading font-bold text-xl" style={{ fontFamily: 'var(--vk-font-heading)' }}>
              Message sent!
            </p>
            <p className="vk-muted text-sm mt-1" style={{ fontFamily: 'var(--vk-font-body)' }}>
              We'll get back to you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isPreview && (
              <p className="text-center text-xs py-2 rounded-lg" style={{ background: 'rgba(6,182,212,.08)', color: 'var(--cyan-dark)', border: '1px dashed var(--cyan)' }}>
                Preview mode — form not active
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-center" style={{ color: 'var(--red)' }}>{errMsg}</p>
            )}
            <input
              className="vk-input"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required={!isPreview}
            />
            <input
              type="email"
              className="vk-input"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required={!isPreview}
            />
            <textarea
              className="vk-input vk-textarea"
              placeholder="Your message…"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              required={!isPreview}
            />
            <button type="submit" disabled={status === 'loading'} className="vk-btn w-full">
              {status === 'loading' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

/* ── Main renderer ── */
const SECTION_MAP = {
  hero: HeroSection,
  features: FeaturesSection,
  gallery: GallerySection,
  contact: ContactSection,
}

export default function PageRenderer({ page, isPreview = false }) {
  useThemeFont(page.theme)

  const content = page.content || {}
  const order = content.sectionOrder || ['hero', 'features', 'gallery', 'contact']

  return (
    <div className="theme-root" data-theme={page.theme} style={{ minHeight: '100vh' }}>
      {order.map((sectionKey) => {
        const Component = SECTION_MAP[sectionKey]
        if (!Component) return null
        return (
          <Component
            key={sectionKey}
            data={content[sectionKey] || {}}
            theme={page.theme}
            slug={page.slug}
            isPreview={isPreview}
          />
        )
      })}
    </div>
  )
}
