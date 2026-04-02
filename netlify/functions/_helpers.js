// Shared utilities for Netlify Functions
const jwt = require('jsonwebtoken')
const { createClient } = require('@supabase/supabase-js')

function getSupabase() {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
  )
}

function cors(body, statusCode = 200, extra = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      ...extra,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }
}

function ok(data, extra = {}) {
  return cors(data, 200, extra)
}

function created(data, extra = {}) {
  return cors(data, 201, extra)
}

function err(message, status = 400) {
  return cors({ error: message }, status)
}

function preflight() {
  return cors('', 204)
}

function verifyToken(event) {
  const authHeader = event.headers.authorization || event.headers.Authorization || ''
  const token = authHeader.replace('Bearer ', '').trim()
  if (!token) throw new Error('No token')
  return jwt.verify(token, process.env.JWT_SECRET)
}

function parseBody(event) {
  try {
    return JSON.parse(event.body || '{}')
  } catch {
    return {}
  }
}

// Extract :id from path like /api/pages/123 or /api/pages/123/publish
function extractSegments(event) {
  const path = event.path || ''
  // path looks like /.netlify/functions/page or /api/pages/123/publish
  const parts = path.split('/').filter(Boolean)
  return parts
}

module.exports = { getSupabase, ok, created, err, preflight, verifyToken, parseBody, extractSegments }
