// Handles:
//   GET  /api/public/pages/:slug         → fetch published page
//   POST /api/public/pages/:slug/view    → increment view count
//   POST /api/public/pages/:slug/contact → store contact form submission
const { getSupabase, ok, created, err, preflight, parseBody } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()

  const supabase = getSupabase()

  // Parse: /api/public/pages/:slug  or  /api/public/pages/:slug/view|contact
  const pathParts = event.path
    .replace(/\/api\/public\/pages\/?/, '')
    .split('/')
    .filter(Boolean)

  const slug = pathParts[0]
  const action = pathParts[1] // 'view' | 'contact' | undefined

  if (!slug) return err('Slug required')

  // ── POST /view — increment view count ─────────────────
  if (event.httpMethod === 'POST' && action === 'view') {
    const { data: page } = await supabase
      .from('pages')
      .select('id, view_count')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (!page) return err('Page not found', 404)

    await supabase
      .from('pages')
      .update({ view_count: (page.view_count || 0) + 1 })
      .eq('id', page.id)

    return ok({ viewed: true })
  }

  // ── POST /contact — store contact submission ───────────
  if (event.httpMethod === 'POST' && action === 'contact') {
    const { name, email, message } = parseBody(event)
    if (!name || !email || !message) return err('Name, email, and message are required')

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) return err('Invalid email address')

    // Find page
    const { data: page } = await supabase
      .from('pages')
      .select('id')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (!page) return err('Page not found', 404)

    const { error } = await supabase
      .from('contact_submissions')
      .insert({ page_id: page.id, name, email, message })

    if (error) return err('Failed to submit', 500)
    return created({ submitted: true })
  }

  // ── GET — fetch published page ─────────────────────────
  if (event.httpMethod === 'GET') {
    const { data: page, error } = await supabase
      .from('pages')
      .select('id, title, slug, theme, content, view_count, created_at')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (error || !page) return err('Page not found', 404)
    return ok({ page })
  }

  return err('Method not allowed', 405)
}
