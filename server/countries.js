// Pays partenaires (section « Réseau international ») gérés depuis l'admin : CRUD, ordre, photo
const express = require('express')
const path = require('path')
const fs = require('fs')
const multer = require('multer')
const sharp = require('sharp')
const db = require('./db')
const { requireAdmin } = require('./auth')

const UPLOAD_DIR = path.join(db.DATA_DIR, 'uploads', 'pays')
fs.mkdirSync(UPLOAD_DIR, { recursive: true })

const clean = (v, max) => (v == null ? '' : String(v).trim().slice(0, max))
const sorted = () => db.countries.all({}, { order: 1, createdAt: 1 })

function sanitize(body, partial = false) {
  const out = {}
  const errors = []
  const has = (k) => body[k] !== undefined
  if (!partial || has('name')) {
    out.name = clean(body.name, 60)
    if (!out.name) errors.push('Le nom du pays est obligatoire.')
  }
  if (!partial || has('desc')) out.desc = clean(body.desc, 160)
  if (!partial || has('visible')) out.visible = body.visible === undefined ? true : Boolean(body.visible)
  return { data: out, errors }
}

function deleteUploaded(url) {
  if (!url || !url.startsWith('/uploads/pays/')) return
  fs.promises.unlink(path.join(UPLOAD_DIR, path.basename(url))).catch(() => {})
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.mimetype)
    cb(ok ? null : new Error('Format non accepté : JPG, PNG, WebP ou AVIF uniquement.'), ok)
  }
})

// Photo convertie en WebP 1200 px, recadrée en 4:3
async function processImage(buffer, id) {
  const name = `${id}-${Date.now().toString(36)}.webp`
  const img = sharp(buffer, { failOn: 'error' }).rotate()
  const meta = await img.metadata()
  if (!meta.width || !meta.height) throw new Error('Image illisible.')
  await img
    .resize(1200, 900, { fit: 'cover', position: 'attention', withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(UPLOAD_DIR, name))
  return `/uploads/pays/${name}`
}

// ---------- Public ----------
const publicRouter = express.Router()
publicRouter.get('/', async (_req, res) => {
  res.set('Cache-Control', 'no-cache')
  res.json(
    (await sorted())
      .filter((c) => c.visible !== false)
      .map((c) => ({ id: c.id, name: c.name, desc: c.desc || '', image: c.image || null }))
  )
})

// ---------- Admin ----------
const adminRouter = express.Router()
adminRouter.use(requireAdmin)

adminRouter.get('/', async (_req, res) => res.json(await sorted()))

adminRouter.post('/', async (req, res) => {
  const { data, errors } = sanitize(req.body || {})
  if (errors.length) return res.status(400).json({ error: errors.join(' ') })
  const all = await sorted()
  data.order = all.length ? (all[all.length - 1].order ?? all.length) + 1 : 0
  data.image = null
  res.status(201).json(await db.countries.insert(data))
})

adminRouter.patch('/:id', async (req, res) => {
  const { data, errors } = sanitize(req.body || {}, true)
  if (errors.length) return res.status(400).json({ error: errors.join(' ') })
  const updated = await db.countries.update(req.params.id, data)
  if (!updated) return res.status(404).json({ error: 'Introuvable.' })
  res.json(updated)
})

// Nouvel ordre : body = { ids: [id1, id2, ...] }
adminRouter.post('/reorder', async (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids : []
  for (let i = 0; i < ids.length; i++) await db.countries.update(String(ids[i]), { order: i })
  res.json(await sorted())
})

adminRouter.post('/:id/image', (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err) {
      const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Image trop lourde (10 Mo maximum).' : err.message
      return res.status(400).json({ error: msg })
    }
    const current = await db.countries.get(req.params.id)
    if (!current) return res.status(404).json({ error: 'Introuvable.' })
    if (!req.file) return res.status(400).json({ error: 'Aucune image reçue.' })
    try {
      const image = await processImage(req.file.buffer, current.id)
      deleteUploaded(current.image)
      res.json(await db.countries.update(current.id, { image }))
    } catch (e) {
      console.error('[pays] Traitement image :', e.message)
      res.status(400).json({ error: 'Impossible de lire cette image. Essayez un autre fichier.' })
    }
  })
})

adminRouter.delete('/:id/image', async (req, res) => {
  const current = await db.countries.get(req.params.id)
  if (!current) return res.status(404).json({ error: 'Introuvable.' })
  deleteUploaded(current.image)
  res.json(await db.countries.update(current.id, { image: null }))
})

adminRouter.delete('/:id', async (req, res) => {
  const current = await db.countries.get(req.params.id)
  if (!current) return res.status(404).json({ error: 'Introuvable.' })
  deleteUploaded(current.image)
  await db.countries.remove(current.id)
  res.json({ ok: true })
})

module.exports = { publicRouter, adminRouter }
