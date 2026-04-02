import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'

const EXAMPLE_THEMES = [
  {
    id: 'minimal',
    name: 'Minimal / Editorial',
    bg: '#fafafa',
    surface: '#fff',
    text: '#1a1a1a',
    accent: '#111',
    preview: ['Clean. Quiet. Authoritative.', 'serif heading energy'],
    font: 'Playfair Display',
    tag: 'Popular',
  },
  {
    id: 'darkneon',
    name: 'Dark / Neon',
    bg: '#070711',
    surface: '#0f0f1e',
    text: '#e2e2ff',
    accent: '#a855f7',
    preview: ['Futuristic vibes.', 'Deep space energy'],
    font: 'Orbitron',
    tag: 'Trending',
  },
  {
    id: 'neobrutal',
    name: 'Neo-Brutal',
    bg: '#f0ef00',
    surface: '#fff',
    text: '#000',
    accent: '#ff2d55',
    preview: ['Zero compromise.', 'Bold. Raw. Loud.'],
    font: 'Space Grotesk',
    tag: 'Bold',
  },
]

const STEPS = [
  { n: '01', title: 'Pick your vibe', desc: 'Choose from 6 handcrafted theme presets — or mix and match to create your own.' },
  { n: '02', title: 'Build your page', desc: 'Add hero, features, gallery, and contact sections. Preview in desktop, tablet, and mobile instantly.' },
  { n: '03', title: 'Publish it', desc: 'One click. Your page is live at a public URL, fast and responsive on every device.' },
]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    el.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return ref
}

export default function Landing() {
  const bodyRef = useReveal()

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--app-bg)' }}>
      <Navbar />

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-4 py-24 sm:py-32 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--cyan), transparent)' }} />
          <div className="absolute bottom-10 right-1/4 w-60 h-60 rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--blue), transparent)' }} />
          <div className="absolute top-1/2 left-10 w-40 h-40 rounded-full opacity-10 blur-2xl"
            style={{ background: 'radial-gradient(circle, var(--red), transparent)' }} />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="section-label mb-6 animate-fade-in">Theme builder · Page maker · Publisher</div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: 'Bricolage Grotesque', letterSpacing: '-0.03em' }}
          >
            Generate a vibe.
            <br />
            <span
              className="inline-block"
              style={{
                background: 'linear-gradient(135deg, var(--cyan) 0%, var(--blue) 50%, var(--red) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Build a site.
            </span>
            <br />
            Ship it.
          </h1>

          <p
            className="text-lg sm:text-xl mb-10 max-w-xl mx-auto leading-relaxed"
            style={{ color: 'var(--ink-500)', fontWeight: 300 }}
          >
            VibeKit Studio turns design themes into published mini-sites in minutes.
            No code. Just vibes.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/signup" className="btn-cta">
              Create your first page →
            </Link>
            <Link to="/login" className="btn-ghost">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <div ref={bodyRef}>
        {/* ── Theme Showcase ─────────────────────────────── */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14 reveal">
              <div className="section-label mb-3">Themes</div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Six vibes. Infinite possibilities.
              </h2>
              <p className="mt-3 text-base" style={{ color: 'var(--ink-500)' }}>
                Each theme is a full design system — colors, fonts, spacing, and button styles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EXAMPLE_THEMES.map((theme, i) => (
                <div
                  key={theme.id}
                  className="reveal rounded-2xl overflow-hidden border"
                  style={{
                    transitionDelay: `${i * 80}ms`,
                    borderColor: 'var(--app-border)',
                    boxShadow: '0 4px 24px rgba(14,41,75,.07)',
                  }}
                >
                  {/* Theme preview card */}
                  <div
                    className="h-44 p-5 flex flex-col justify-between relative overflow-hidden"
                    style={{ background: theme.bg }}
                  >
                    <span
                      className="text-xs font-bold px-2 py-1 rounded-full self-start"
                      style={{
                        background: theme.accent,
                        color: theme.bg === '#f0ef00' ? '#000' : '#fff',
                        fontFamily: 'Bricolage Grotesque',
                      }}
                    >
                      {theme.tag}
                    </span>

                    <div>
                      <p
                        className="text-xl font-bold mb-1"
                        style={{ color: theme.text, fontFamily: theme.font + ', serif' }}
                      >
                        {theme.preview[0]}
                      </p>
                      <p className="text-xs" style={{ color: theme.accent, opacity: 0.8 }}>
                        {theme.preview[1]}
                      </p>
                    </div>

                    {/* Decorative circle */}
                    <div
                      className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-20"
                      style={{ background: theme.accent }}
                    />
                  </div>

                  <div
                    className="px-4 py-3 flex items-center justify-between"
                    style={{ background: 'var(--app-surface)', borderTop: '1px solid var(--app-border-2)' }}
                  >
                    <span className="text-sm font-semibold" style={{ color: 'var(--ink-700)', fontFamily: 'Bricolage Grotesque' }}>
                      {theme.name}
                    </span>
                    <Link to="/signup" className="text-xs font-semibold" style={{ color: 'var(--cyan)' }}>
                      Use this →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ───────────────────────────────── */}
        <section className="py-20 px-4" style={{ background: 'var(--app-surface)', borderTop: '1px solid var(--app-border-2)', borderBottom: '1px solid var(--app-border-2)' }}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14 reveal">
              <div className="section-label mb-3">How it works</div>
              <h2 className="text-3xl sm:text-4xl font-bold">Three steps to published.</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STEPS.map((step, i) => (
                <div key={step.n} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div
                    className="text-4xl font-black mb-4"
                    style={{
                      fontFamily: 'Bricolage Grotesque',
                      background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {step.n}
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Bricolage Grotesque' }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-500)' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────── */}
        <section className="py-24 px-4 text-center">
          <div className="max-w-xl mx-auto reveal">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to vibe?
            </h2>
            <p className="mb-8" style={{ color: 'var(--ink-500)' }}>
              Free to use. No credit card required. Live in minutes.
            </p>
            <Link to="/signup" className="btn-cta">
              Create your first page →
            </Link>
          </div>
        </section>
      </div>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer
        className="border-t py-6 px-4 text-center text-xs"
        style={{ borderColor: 'var(--app-border)', color: 'var(--ink-300)' }}
      >
        <span style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 600, color: 'var(--ink-500)' }}>
          VibeKit Studio
        </span>
        {' '}· Built with 💙 · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
