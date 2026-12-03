// Authentification admin : un mot de passe (variable ADMIN_PASSWORD) donne un jeton signé valable 12 h.
const crypto = require('crypto')

const PASSWORD = process.env.ADMIN_PASSWORD || ''
// Clé de signature : ADMIN_SECRET si fournie, sinon dérivée du mot de passe
const SECRET = process.env.ADMIN_SECRET || crypto.createHash('sha256').update(`usma:${PASSWORD}`).digest('hex')
const TTL_MS = 12 * 60 * 60 * 1000

const b64 = (s) => Buffer.from(s).toString('base64url')
const sign = (data) => crypto.createHmac('sha256', SECRET).update(data).digest('base64url')

function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest()
  const hb = crypto.createHash('sha256').update(String(b)).digest()
  return crypto.timingSafeEqual(ha, hb)
}

function issueToken() {
  const payload = b64(JSON.stringify({ role: 'admin', exp: Date.now() + TTL_MS }))
  return `${payload}.${sign(payload)}`
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return false
  const [payload, sig] = token.split('.')
  if (!safeEqual(sig, sign(payload))) return false
  try {
    const { exp } = JSON.parse(Buffer.from(payload, 'base64url').toString())
    return typeof exp === 'number' && exp > Date.now()
  } catch {
    return false
  }
}

// Limite les tentatives de connexion : 8 essais ratés par IP sur 15 minutes
const attempts = new Map()
const WINDOW = 15 * 60 * 1000
function tooManyAttempts(ip) {
  const now = Date.now()
  const rec = attempts.get(ip)
  if (!rec || now - rec.first > WINDOW) return false
  return rec.count >= 8
}
function recordFailure(ip) {
  const now = Date.now()
  const rec = attempts.get(ip)
  if (!rec || now - rec.first > WINDOW) attempts.set(ip, { first: now, count: 1 })
  else rec.count++
}

function loginHandler(req, res) {
  if (!PASSWORD) {
    return res.status(503).json({
      error: "L'espace admin n'est pas configuré : définissez la variable ADMIN_PASSWORD sur le serveur."
    })
  }
  const ip = req.ip
  if (tooManyAttempts(ip)) {
    return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans 15 minutes.' })
  }
  const { password } = req.body || {}
  if (!password || !safeEqual(password, PASSWORD)) {
    recordFailure(ip)
    return res.status(401).json({ error: 'Mot de passe incorrect.' })
  }
  attempts.delete(ip)
  res.json({ token: issueToken(), expiresIn: TTL_MS })
}

function requireAdmin(req, res, next) {
  const header = req.get('authorization') || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  if (!PASSWORD || !verifyToken(token)) {
    return res.status(401).json({ error: 'Session expirée ou non autorisée.' })
  }
  next()
}

module.exports = { loginHandler, requireAdmin }
