// Handles:
//   GET    /api/pages/:id
//   PUT    /api/pages/:id
//   DELETE /api/pages/:id
//   POST   /api/pages/:id/publish
//   POST   /api/pages/:id/unpublish
//   POST   /api/pages/:id/duplicate
const { getSupabase, ok, created, err, preflight, verifyToken, parseBody } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()

  try {
    const payload = verifyToken(event)
    const supabase = getSupabase()

    // Parse path to get id and optional action
    // path examples: /api/pages/123, /api/pages/123/publish
    const pathParts = event.path.replace(/\/api\/pages\/?/, '').split('/').filter(Boolean)
    const id = pathParts[0]
    const action = pathParts[1] // 'publish' | 'unpublish' | 'duplicate' | undefined

    if (!id) return err('Page ID required')

    // Ownership check helper
    const assertOwner = async () => {
      const { data } = await supabase
        .from('pages')
        .select('user_id')
        .eq('id', id)
        .single()
      if (!data) return false
      return data.user_id === payload.userId
    }

    // ── POST actions ──────────────────────────────────────
    if (event.httpMethod === 'POST') {
      if (!action) return err('Action required', 400)

      if (!(await assertOwner())) return err('Not found', 404)

      if (action === 'publish') {
        const { data, error } = await supabase
          .from('pages')
          .update({ status: 'published', updated_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single()
        if (error) return err('Failed to publish', 500)
        return ok({ page: data })
      }

      if (action === 'unpublish') {
        const { data, error } = await supabase
          .from('pages')
          .update({ status: 'draft', updated_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single()
        if (error) return err('Failed to unpublish', 500)
        return ok({ page: data })
      }

      if (action === 'duplicate') {
        const { data: original, error: fetchErr } = await supabase
          .from('pages')
          .select('*')
          .eq('id', id)
          .single()
        if (fetchErr || !original) return err('Page not found', 404)

        // Generate unique slug
        const baseSlug = `${original.slug}-copy`
        let slug = baseSlug
        let counter = 1
        while (true) {
          const { data: existing } = await supabase
            .from('pages')
            .select('id')
            .eq('slug', slug)
            .single()
          if (!existing) break
          slug = `${baseSlug}-${counter++}`
        }

        const { data: clone, error: cloneErr } = await supabase
          .from('pages')
          .insert({
            user_id: payload.userId,
            title: `${original.title} (Copy)`,
            slug,
            status: 'draft',
            theme: original.theme,
            content: original.content,
          })
          .select()
          .single()

        if (cloneErr) return err('Failed to duplicate', 500)
        return created({ page: clone })
      }

      return err('Unknown action', 400)
    }

    // ── GET single page ───────────────────────────────────
    if (event.httpMethod === 'GET') {
      const { data, error } = await supabase
        .from('pages')
        .select('*')
        .eq('id', id)
        .eq('user_id', payload.userId)
        .single()
      if (error || !data) return err('Page not found', 404)
      return ok({ page: data })
    }

    // ── PUT update page ───────────────────────────────────
    if (event.httpMethod === 'PUT') {
      if (!(await assertOwner())) return err('Not found', 404)

      const { title, slug, theme, content } = parseBody(event)

      // If slug is changing, check uniqueness
      if (slug) {
        const { data: slugCheck } = await supabase
          .from('pages')
          .select('id')
          .eq('slug', slug)
          .neq('id', id)
          .single()
        if (slugCheck) return err('Slug already taken', 409)
      }

      const updates = {
        ...(title && { title }),
        ...(slug && { slug }),
        ...(theme && { theme }),
        ...(content !== undefined && { content }),
        updated_at: new Date().toISOString(),
      }

      const { data, error } = await supabase
        .from('pages')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) return err('Failed to update page', 500)
      return ok({ page: data })
    }

    // ── DELETE page ───────────────────────────────────────
    if (event.httpMethod === 'DELETE') {
      if (!(await assertOwner())) return err('Not found', 404)
      const { error } = await supabase.from('pages').delete().eq('id', id)
      if (error) return err('Failed to delete', 500)
      return ok({ deleted: true })
    }

    return err('Method not allowed', 405)
  } catch (e) {
    console.error(e)
    return err('Unauthorized', 401)
  }
}
