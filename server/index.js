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

// In-memory store
const messages = []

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
        ? `Nouveau message : ${subject}`
        : 'Nouveau message depuis le site USMA',

      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Nouveau message depuis le site USMA</h2>

          <p><strong>Nom :</strong> ${name}</p>
          <p><strong>Email :</strong> ${email}</p>
          <p><strong>Téléphone :</strong> ${phone || 'Non renseigné'}</p>
          <p><strong>Sujet :</strong> ${subject || 'Non renseigné'}</p>

          <hr />

          <h3>Message :</h3>
          <p>${message.replace(/\n/g, '<br>')}</p>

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

