const { ok, err, preflight } = require('./_helpers')

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight()
  return ok({ message: 'Logged out' })
}
