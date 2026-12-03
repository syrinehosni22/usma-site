// Charge les variables de server/.env (si le fichier existe) avant tout le reste
require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true })

const express = require('express')
const cors = require('cors')
const path = require('path')
const nodemailer = require('nodemailer')
const store = require('./store')
const { loginHandler, requireAdmin } = require('./auth')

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

// ---------- Formulaires publics ----------

app.post('/api/contact', async (req, res) => {
  const b = req.body || {}
  const name = clean(b.name, 120)
  const email = clean(b.email, 160)
  const message = clean(b.message, 5000)

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email et message sont requis.' })
  }

  const entry = await store.messages.insert({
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

  const entry = await store.quotes.insert({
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

// ---------- Espace admin ----------

app.post('/api/admin/login', loginHandler)

const admin = express.Router()
admin.use(requireAdmin)

admin.get('/session', (_req, res) => res.json({ ok: true }))

admin.get('/quotes', (_req, res) => res.json(store.quotes.all()))
admin.get('/messages', (_req, res) => res.json(store.messages.all()))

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

admin.patch('/quotes/:id', patchRoute(store.quotes, QUOTE_STATUSES))
admin.delete('/quotes/:id', deleteRoute(store.quotes))
admin.patch('/messages/:id', patchRoute(store.messages, MESSAGE_STATUSES))
admin.delete('/messages/:id', deleteRoute(store.messages))

app.use('/api/admin', admin)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Toute autre route /api inconnue
app.use('/api', (_req, res) => res.status(404).json({ error: 'Route inconnue.' }))

// ---------- Site React ----------
const clientDist = path.join(__dirname, '..', 'client', 'dist')

app.use(express.static(clientDist))

app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`USMA server running on http://localhost:${PORT}`)
  console.log(`Données enregistrées dans : ${store.DATA_DIR}`)
  if (!process.env.ADMIN_PASSWORD) {
    console.warn('[admin] ADMIN_PASSWORD non défini : le tableau de bord /admin est désactivé.')
  }
})
