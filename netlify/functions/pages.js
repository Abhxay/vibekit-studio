const { getSupabase, ok, created, err, preflight, verifyToken, parseBody } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()

  try {
    const payload = verifyToken(event)
    const supabase = getSupabase()

    // GET /api/pages — list user's pages
    if (event.httpMethod === 'GET') {
      const { data, error } = await supabase
        .from('pages')
        .select('id, title, slug, status, theme, view_count, created_at, updated_at')
        .eq('user_id', payload.userId)
        .order('updated_at', { ascending: false })

      if (error) return err('Failed to fetch pages', 500)
      return ok({ pages: data })
    }

    // POST /api/pages — create new page
    if (event.httpMethod === 'POST') {
      const { title, slug, theme, content } = parseBody(event)

      if (!title || !slug) return err('Title and slug are required')

      // Check slug uniqueness
      const { data: existing } = await supabase
        .from('pages')
        .select('id')
        .eq('slug', slug)
        .single()

      if (existing) return err('Slug already taken. Please choose another.', 409)

      const { data: page, error } = await supabase
        .from('pages')
        .insert({
          user_id: payload.userId,
          title,
          slug,
          theme: theme || 'minimal',
          content: content || {},
          status: 'draft',
        })
        .select()
        .single()

      if (error) return err('Failed to create page', 500)
      return created({ page })
    }

    return err('Method not allowed', 405)
  } catch {
    return err('Unauthorized', 401)
  }
}
