// Charge les variables de server/.env (si le fichier existe) avant tout le reste
require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true })

const express = require('express')
// Transmet les erreurs des routes async au gestionnaire d'erreurs d'Express
require('express-async-errors')
const cors = require('cors')
const path = require('path')
const nodemailer = require('nodemailer')
const db = require('./db')
const { runMigrations } = require('./migrate')
const { loginHandler, requireAdmin } = require('./auth')
const specialties = require('./specialties')
const countries = require('./countries')

const app = express()
const PORT = process.env.PORT || 4000
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'usmaennasr@gmail.com'

app.set('trust proxy', 1)
app.use(cors())
app.use(express.json({ limit: '100kb' }))

// Configuration Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

// Échappe le HTML des champs utilisateur avant de les insérer dans l'email
const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

// Nettoie et limite la longueur d'un champ texte
const clean = (v, max = 300) => (v == null || v === '' ? null : String(v).trim().slice(0, max))

const QUOTE_STATUSES = ['nouveau', 'en_cours', 'devis_envoye', 'confirme', 'annule']
const MESSAGE_STATUSES = ['nouveau', 'lu', 'traite']
const REVIEW_STATUSES = ['en_attente', 'approuve', 'refuse']

// ---------- Formulaires publics ----------

app.post('/api/contact', async (req, res) => {
  const b = req.body || {}
  const name = clean(b.name, 120)
  const email = clean(b.email, 160)
  const message = clean(b.message, 5000)

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email et message sont requis.' })
  }

  const entry = await db.messages.insert({
    name,
    email,
    phone: clean(b.phone, 40),
    subject: clean(b.subject, 200),
    message,
    status: 'nouveau',
    notes: ''
  })

  // La demande est enregistrée : l'email n'est qu'une notification en plus
  let emailSent = true
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: entry.subject ? `Nouveau message : ${entry.subject.slice(0, 120)}` : 'Nouveau message depuis le site USMA',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Nouveau message depuis le site USMA</h2>
          <p><strong>Nom :</strong> ${esc(name)}</p>
          <p><strong>Email :</strong> ${esc(email)}</p>
          <p><strong>Téléphone :</strong> ${esc(entry.phone) || 'Non renseigné'}</p>
          <p><strong>Sujet :</strong> ${esc(entry.subject) || 'Non renseigné'}</p>
          <hr />
          <h3>Message :</h3>
          <p>${esc(message).replace(/\n/g, '<br>')}</p>
          <hr />
          <p><small>Reçu le : ${new Date().toLocaleString('fr-FR')}</small></p>
        </div>
      `
    })
    console.log('[contact] Email envoyé avec succès')
  } catch (error) {
    emailSent = false
    console.error('[contact] Message enregistré, mais email non envoyé :', error.message)
  }

  res.status(201).json({ ok: true, emailSent, message: 'Message reçu.' })
})

app.post('/api/devis', async (req, res) => {
  const b = req.body || {}
  const name = clean(b.name, 120)
  const email = clean(b.email, 160)
  const phone = clean(b.phone, 40)
  const specialty = clean(b.specialty, 120)

  if (!name || !email || !phone || !specialty || !b.consent) {
    return res.status(400).json({ error: 'name, email, phone, specialty et consent sont requis.' })
  }

  const entry = await db.quotes.insert({
    name,
    email,
    phone,
    country: clean(b.country, 80),
    specialty,
    services: Array.isArray(b.services) ? b.services.slice(0, 20).map((s) => String(s).slice(0, 80)) : [],
    date: clean(b.date, 20),
    companions: clean(b.companions, 5) || '0',
    details: clean(b.details, 5000),
    status: 'nouveau',
    notes: ''
  })

  const row = (label, value) =>
    `<tr><td style="padding:8px 12px;background:#f1f5f9;font-weight:600;width:200px;">${label}</td>` +
    `<td style="padding:8px 12px;">${esc(value) || '<em>Non renseigné</em>'}</td></tr>`

  let emailSent = true
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: `Demande de devis : ${specialty.slice(0, 80)} — ${name.slice(0, 60)}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color:#0f1b2d;">
          <h2 style="color:#173A6A;">Nouvelle demande de devis — site USMA</h2>
          <table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e2e8f0;">
            ${row('Nom', name)}
            ${row('Email', email)}
            ${row('Téléphone / WhatsApp', phone)}
            ${row('Pays', entry.country)}
            ${row('Intervention', specialty)}
            ${row('Services complémentaires', entry.services.join(', '))}
            ${row('Date souhaitée', entry.date)}
            ${row('Accompagnant(s)', entry.companions)}
          </table>
          <h3 style="color:#173A6A;">Détails</h3>
          <p>${esc(entry.details).replace(/\n/g, '<br>') || '<em>Aucun détail</em>'}</p>
          <hr />
          <p><small>Reçu le : ${new Date().toLocaleString('fr-FR')}</small></p>
        </div>
      `
    })
    console.log('[devis] Email envoyé avec succès')
  } catch (error) {
    emailSent = false
    console.error('[devis] Demande enregistrée, mais email non envoyé :', error.message)
  }

  res.status(201).json({ ok: true, emailSent, message: 'Demande de devis reçue.' })
})

// ---------- Avis clients ----------

// Anti-spam simple : 3 avis max par IP et par heure
const reviewHits = new Map()
function reviewRateLimited(ip) {
  const now = Date.now()
  const hits = (reviewHits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000)
  if (hits.length >= 3) return true
  hits.push(now)
  reviewHits.set(ip, hits)
  return false
}

// Champs visibles publiquement (jamais l'email)
const publicReview = (r) => ({
  id: r.id,
  name: r.name,
  country: r.country,
  specialty: r.specialty,
  rating: r.rating,
  text: r.text,
  createdAt: r.createdAt
})

app.get('/api/avis', async (req, res) => {
  let approved = await db.reviews.all({ status: 'approuve' })

  // Filtre optionnel par spécialité : ?specialty=Nom|Ancien libellé|...
  if (req.query.specialty) {
    const wanted = String(req.query.specialty)
      .split('|')
      .map((x) => x.trim().toLowerCase())
      .filter(Boolean)
    approved = approved.filter((r) => r.specialty && wanted.includes(r.specialty.trim().toLowerCase()))
  }

  const count = approved.length
  const average = count ? Math.round((approved.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10 : null
  res.json({ count, average, reviews: approved.slice(0, 30).map(publicReview) })
})

app.post('/api/avis', async (req, res) => {
  const b = req.body || {}

  // Champ piège invisible : rempli uniquement par les robots
  if (b.website) return res.status(201).json({ ok: true })

  const name = clean(b.name, 60)
  const text = clean(b.text, 1500)
  const rating = Number(b.rating)

  if (!name || !text || !b.consent || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Nom, note (1 à 5), avis et consentement sont requis.' })
  }
  if (text.length < 20) {
    return res.status(400).json({ error: 'Votre avis doit contenir au moins 20 caractères.' })
  }
  if (reviewRateLimited(req.ip)) {
    return res.status(429).json({ error: 'Trop d’avis envoyés. Réessayez plus tard.' })
  }

  const entry = await db.reviews.insert({
    name,
    email: clean(b.email, 160),
    country: clean(b.country, 80),
    specialty: clean(b.specialty, 120),
    rating,
    text,
    status: 'en_attente',
    notes: ''
  })

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: NOTIFY_EMAIL,
      subject: `Nouvel avis client (${rating}/5) à valider — ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2 style="color:#173A6A;">Nouvel avis client à valider</h2>
          <p><strong>Note :</strong> ${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)</p>
          <p><strong>Nom :</strong> ${esc(name)}</p>
          <p><strong>Pays :</strong> ${esc(entry.country) || '—'}</p>
          <p><strong>Intervention :</strong> ${esc(entry.specialty) || '—'}</p>
          <p><strong>Avis :</strong><br>${esc(text).replace(/\n/g, '<br>')}</p>
          <p>Validez-le depuis le tableau de bord : <strong>/admin</strong> → Avis clients.</p>
        </div>
      `
    })
  } catch (error) {
    console.error('[avis] Avis enregistré, mais email non envoyé :', error.message)
  }

  res.status(201).json({ ok: true, message: 'Merci ! Votre avis sera publié après validation.' })
})

// ---------- Espace admin ----------

app.post('/api/admin/login', loginHandler)

// Spécialités (publiques + gestion admin)
app.use('/api/specialites', specialties.publicRouter)
app.use('/api/admin/specialites', specialties.adminRouter)
// Pays partenaires (Réseau international)
app.use('/api/pays', countries.publicRouter)
app.use('/api/admin/pays', countries.adminRouter)

const admin = express.Router()
admin.use(requireAdmin)

admin.get('/session', (_req, res) => res.json({ ok: true }))

admin.get('/quotes', async (_req, res) => res.json(await db.quotes.all()))
admin.get('/messages', async (_req, res) => res.json(await db.messages.all()))
admin.get('/reviews', async (_req, res) => res.json(await db.reviews.all()))

function patchRoute(collection, statuses) {
  return async (req, res) => {
    const patch = {}
    if (req.body.status !== undefined) {
      if (!statuses.includes(req.body.status)) return res.status(400).json({ error: 'Statut invalide.' })
      patch.status = req.body.status
    }
    if (req.body.notes !== undefined) patch.notes = String(req.body.notes).slice(0, 5000)
    const item = await collection.update(req.params.id, patch)
    if (!item) return res.status(404).json({ error: 'Introuvable.' })
    res.json(item)
  }
}
function deleteRoute(collection) {
  return async (req, res) => {
    const ok = await collection.remove(req.params.id)
    if (!ok) return res.status(404).json({ error: 'Introuvable.' })
    res.json({ ok: true })
  }
}

admin.patch('/quotes/:id', patchRoute(db.quotes, QUOTE_STATUSES))
admin.delete('/quotes/:id', deleteRoute(db.quotes))
admin.patch('/messages/:id', patchRoute(db.messages, MESSAGE_STATUSES))
admin.delete('/messages/:id', deleteRoute(db.messages))
// Ajout manuel d'un témoignage reçu par WhatsApp, email, etc. (avec l'accord du patient)
admin.post('/reviews', async (req, res) => {
  const b = req.body || {}
  const name = clean(b.name, 60)
  const text = clean(b.text, 1500)
  const rating = Number(b.rating)
  if (!name || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Nom, note (1 à 5) et texte sont requis.' })
  }
  if (!b.consent) {
    return res.status(400).json({ error: "Confirmez avoir l'accord du patient pour publier son témoignage." })
  }
  const status = REVIEW_STATUSES.includes(b.status) ? b.status : 'approuve'
  let createdAt
  if (b.date && /^\d{4}-\d{2}-\d{2}$/.test(b.date)) createdAt = new Date(`${b.date}T12:00:00Z`).toISOString()

  const entry = await db.reviews.insert({
    name,
    email: clean(b.email, 160),
    country: clean(b.country, 80),
    specialty: clean(b.specialty, 120),
    rating,
    text,
    status,
    source: 'admin',
    notes: clean(b.notes, 2000) || '',
    ...(createdAt ? { createdAt } : {})
  })
  res.status(201).json(entry)
})
admin.patch('/reviews/:id', patchRoute(db.reviews, REVIEW_STATUSES))
admin.delete('/reviews/:id', deleteRoute(db.reviews))

// ---------- Suivi clients ----------
const CLIENT_STATUSES = ['en_cours', 'en_attente', 'termine', 'annule']

// Valide les champs d'une fiche client. « partial » : seuls les champs envoyés sont vérifiés (modification)
function clientFields(b, partial) {
  const out = {}
  const errors = []
  for (const [key, max, label] of [
    ['nom', 80, 'Nom'],
    ['prenom', 80, 'Prénom'],
    ['nationalite', 80, 'Nationalité']
  ]) {
    if (partial && b[key] === undefined) continue
    const v = clean(b[key], max)
    if (!v) errors.push(`${label} : champ obligatoire.`)
    else out[key] = v
  }
  if (!partial || b.suivi !== undefined) out.suivi = clean(b.suivi, 5000) || ''
  if (!partial || b.statut !== undefined) {
    const statut = b.statut === undefined || b.statut === '' ? 'en_cours' : b.statut
    if (!CLIENT_STATUSES.includes(statut)) errors.push('Statut invalide.')
    else out.statut = statut
  }
  for (const [key, max] of [['telephone', 40], ['email', 160], ['intervention', 120]]) {
    if (!partial || b[key] !== undefined) out[key] = clean(b[key], max) || ''
  }
  if (!partial && b.quoteId) out.quoteId = clean(b.quoteId, 40)
  return { out, errors }
}

admin.get('/clients', async (_req, res) => res.json(await db.clients.all()))
admin.post('/clients', async (req, res) => {
  const { out, errors } = clientFields(req.body || {}, false)
  if (errors.length) return res.status(400).json({ error: errors.join(' ') })
  res.status(201).json(await db.clients.insert(out))
})
admin.patch('/clients/:id', async (req, res) => {
  const { out, errors } = clientFields(req.body || {}, true)
  if (errors.length) return res.status(400).json({ error: errors.join(' ') })
  const item = await db.clients.update(req.params.id, out)
  if (!item) return res.status(404).json({ error: 'Introuvable.' })
  res.json(item)
})
admin.delete('/clients/:id', deleteRoute(db.clients))

app.use('/api/admin', admin)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Erreurs inattendues (ex. base de données indisponible)
app.use('/api', (err, _req, res, _next) => {
  console.error('[api]', err)
  res.status(500).json({ error: 'Erreur serveur. Réessayez dans un instant.' })
})

// Toute autre route /api inconnue
app.use('/api', (_req, res) => res.status(404).json({ error: 'Route inconnue.' }))

// ---------- Site React ----------
const clientDist = path.join(__dirname, '..', 'client', 'dist')

// Photos envoyées depuis l'admin
app.use('/uploads', express.static(specialties.UPLOAD_ROOT, { maxAge: '30d', immutable: true }))

app.use(express.static(clientDist))

app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'))
})

async function start() {
  try {
    await db.connect()
  } catch (err) {
    console.error(`\n[MongoDB] Connexion impossible à ${db.safeUri()}`)
    console.error('  → Vérifiez que MongoDB est installé et démarré, ou corrigez MONGODB_URI dans server/.env')
    console.error(`  Détail : ${err.message}\n`)
    process.exit(1)
  }
  await runMigrations()
  app.listen(PORT, () => {
    console.log(`USMA server running on http://localhost:${PORT}`)
    console.log(`Base MongoDB : ${db.safeUri()}`)
    console.log(`Photos enregistrées dans : ${db.DATA_DIR}`)
    if (!process.env.ADMIN_PASSWORD) {
      console.warn('[admin] ADMIN_PASSWORD non défini : le tableau de bord /admin est désactivé.')
    }
  })
}

if (require.main === module) start()

module.exports = { app, start }
