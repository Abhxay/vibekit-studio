const { getSupabase, ok, err, preflight, verifyToken } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()

  try {
    const payload = verifyToken(event)
    const supabase = getSupabase()

    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, created_at')
      .eq('id', payload.userId)
      .single()

    if (error || !user) return err('User not found', 404)

    return ok({ user })
  } catch {
    return err('Unauthorized', 401)
  }
}
