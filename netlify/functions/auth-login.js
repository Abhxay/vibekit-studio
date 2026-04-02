const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { getSupabase, ok, err, preflight, parseBody } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()
  if (event.httpMethod !== 'POST') return err('Method not allowed', 405)

  const { email, password } = parseBody(event)
  if (!email || !password) return err('Email and password are required')

  const supabase = getSupabase()

  const { data: user, error } = await supabase
    .from('users')
    .select('id, email, password_hash')
    .eq('email', email.toLowerCase())
    .single()

  if (error || !user) return err('Invalid email or password', 401)

  const valid = await bcrypt.compare(password, user.password_hash)
  if (!valid) return err('Invalid email or password', 401)

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return ok({ user: { id: user.id, email: user.email }, token })
}
