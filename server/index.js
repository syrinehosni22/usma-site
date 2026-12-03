const express = require('express')
const cors = require('cors')
const path = require('path')
const nodemailer = require('nodemailer')

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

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

// In-memory store
const messages = []
const quotes = []

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'name, email et message sont requis.'
    })
  }

  const entry = {
    id: messages.length + 1,
    name,
    email,
    phone: phone || null,
    subject: subject || null,
    message,
    receivedAt: new Date().toISOString()
  }

  messages.push(entry)

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'usmaennasr@gmail.com',
      replyTo: email,
      subject: subject
        ? `Nouveau message : ${String(subject).slice(0, 120)}`
        : 'Nouveau message depuis le site USMA',

      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Nouveau message depuis le site USMA</h2>

          <p><strong>Nom :</strong> ${esc(name)}</p>
          <p><strong>Email :</strong> ${esc(email)}</p>
          <p><strong>Téléphone :</strong> ${esc(phone) || 'Non renseigné'}</p>
          <p><strong>Sujet :</strong> ${esc(subject) || 'Non renseigné'}</p>

          <hr />

          <h3>Message :</h3>
          <p>${esc(message).replace(/\n/g, '<br>')}</p>

          <hr />

          <p>
            <small>
              Reçu le : ${new Date().toLocaleString('fr-FR')}
            </small>
          </p>
        </div>
      `
    })

    console.log('[contact] Email envoyé avec succès')

    res.status(201).json({
      ok: true,
      message: 'Message reçu et envoyé avec succès.'
    })

  } catch (error) {
    console.error('[contact] Erreur lors de l’envoi du mail:', error)

    res.status(500).json({
      error: 'Le message a été reçu mais l’envoi de l’email a échoué.'
    })
  }
})

app.get('/api/contact', (_req, res) => {
  res.json({
    count: messages.length,
    messages
  })
})

// Demande de devis
app.post('/api/devis', async (req, res) => {
  const {
    name, email, phone, country, specialty,
    services = [], date, companions, details, consent
  } = req.body || {}

  if (!name || !email || !phone || !specialty || !consent) {
    return res.status(400).json({
      error: 'name, email, phone, specialty et consent sont requis.'
    })
  }

  const entry = {
    id: quotes.length + 1,
    name, email, phone,
    country: country || null,
    specialty,
    services: Array.isArray(services) ? services.map(String) : [],
    date: date || null,
    companions: companions || '0',
    details: details || null,
    receivedAt: new Date().toISOString()
  }
  quotes.push(entry)

  const row = (label, value) =>
    `<tr><td style="padding:8px 12px;background:#f1f5f9;font-weight:600;width:200px;">${label}</td>` +
    `<td style="padding:8px 12px;">${esc(value) || '<em>Non renseigné</em>'}</td></tr>`

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'usmaennasr@gmail.com',
      replyTo: email,
      subject: `Demande de devis : ${String(specialty).slice(0, 80)} — ${String(name).slice(0, 60)}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color:#0f1b2d;">
          <h2 style="color:#173A6A;">Nouvelle demande de devis — site USMA</h2>
          <table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e2e8f0;">
            ${row('Nom', name)}
            ${row('Email', email)}
            ${row('Téléphone / WhatsApp', phone)}
            ${row('Pays', country)}
            ${row('Intervention', specialty)}
            ${row('Services complémentaires', entry.services.join(', '))}
            ${row('Date souhaitée', date)}
            ${row('Accompagnant(s)', companions)}
          </table>
          <h3 style="color:#173A6A;">Détails</h3>
          <p>${esc(details).replace(/\n/g, '<br>') || '<em>Aucun détail</em>'}</p>
          <hr />
          <p><small>Reçu le : ${new Date().toLocaleString('fr-FR')}</small></p>
        </div>
      `
    })

    console.log('[devis] Email envoyé avec succès')
    res.status(201).json({ ok: true, message: 'Demande de devis envoyée.' })
  } catch (error) {
    console.error('[devis] Erreur lors de l’envoi du mail:', error)
    res.status(500).json({
      error: 'La demande a été reçue mais l’envoi de l’email a échoué.'
    })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Serve React
const clientDist = path.join(__dirname, '..', 'client', 'dist')

app.use(express.static(clientDist))

app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`USMA server running on http://localhost:${PORT}`)
})

