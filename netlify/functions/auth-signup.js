const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { getSupabase, ok, created, err, preflight, parseBody } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()
  if (event.httpMethod !== 'POST') return err('Method not allowed', 405)

  const { email, password } = parseBody(event)

  if (!email || !password) return err('Email and password are required')
  if (password.length < 6) return err('Password must be at least 6 characters')

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return err('Invalid email address')

  const supabase = getSupabase()

  // Check if user already exists
  const { data: existing } = await supabase
    .from('users')
    .select('id')
    .eq('email', email.toLowerCase())
    .single()

  if (existing) return err('Email already in use', 409)

  const passwordHash = await bcrypt.hash(password, 12)

  const { data: user, error } = await supabase
    .from('users')
    .insert({ email: email.toLowerCase(), password_hash: passwordHash })
    .select('id, email, created_at')
    .single()

  if (error) return err('Failed to create account', 500)

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return created({ user: { id: user.id, email: user.email }, token })
}
