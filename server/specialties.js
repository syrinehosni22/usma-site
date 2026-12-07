// Spécialités médicales gérées depuis l'admin (CRUD + photos)
const express = require('express')
const path = require('path')
const fs = require('fs')
const crypto = require('crypto')
const multer = require('multer')
const sharp = require('sharp')
const db = require('./db')
const { requireAdmin } = require('./auth')

const CATEGORIES = ['Chirurgie', 'Médecine', 'Esthétique', 'Biologie & imagerie']
const ICONS = [
  'Baby', 'Smile', 'SmilePlus', 'Bone', 'HeartPulse', 'Droplet', 'Activity', 'Venus', 'Brain', 'Eye', 'Ear',
  'ShieldPlus', 'FlaskConical', 'Heart', 'Stethoscope', 'Dna', 'Wind', 'Accessibility', 'Bandage',
  'Syringe', 'Wand2', 'Scissors', 'Leaf', 'TestTube', 'ScanLine', 'Microscope', 'Sparkles'
]

const UPLOAD_DIR = path.join(db.DATA_DIR, 'uploads', 'specialites')
fs.mkdirSync(UPLOAD_DIR, { recursive: true })

// ---------- Utilitaires ----------
const clean = (v, max) => (v == null ? '' : String(v).trim().slice(0, max))

const slugify = (str) =>
  String(str)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'specialite'

async function uniqueSlug(base, exceptId) {
  const taken = new Set((await db.specialties.all()).filter((s) => s.id !== exceptId).map((s) => s.slug))
  let slug = base
  let i = 2
  while (taken.has(slug)) slug = `${base}-${i++}`
  return slug
}

const sorted = () => db.specialties.all({}, { order: 1, createdAt: 1 })

// Champs modifiables + validation
function sanitize(body, partial = false) {
  const out = {}
  const errors = []
  const has = (k) => body[k] !== undefined

  if (!partial || has('name')) {
    out.name = clean(body.name, 80)
    if (!out.name) errors.push('Le nom est obligatoire.')
  }
  if (!partial || has('category')) {
    out.category = CATEGORIES.includes(body.category) ? body.category : null
    if (!out.category) errors.push('Catégorie invalide.')
  }
  if (has('icon') || !partial) out.icon = ICONS.includes(body.icon) ? body.icon : 'Sparkles'
  if (has('tagline') || !partial) out.tagline = clean(body.tagline, 160)
  if (has('description') || !partial) out.description = clean(body.description, 3000)
  if (has('procedures') || !partial) {
    out.procedures = (Array.isArray(body.procedures) ? body.procedures : [])
      .map((p) => clean(p, 120))
      .filter(Boolean)
      .slice(0, 20)
  }
  if (has('aliases')) {
    out.aliases = (Array.isArray(body.aliases) ? body.aliases : []).map((a) => clean(a, 80)).filter(Boolean).slice(0, 10)
  }
  if (has('highlight') || !partial) out.highlight = Boolean(body.highlight)
  if (has('visible') || !partial) out.visible = body.visible === undefined ? true : Boolean(body.visible)
  if (has('order')) out.order = Number.isFinite(Number(body.order)) ? Number(body.order) : 0
  if (has('slug') && body.slug) out.slug = slugify(body.slug)
  return { data: out, errors }
}

// Supprime les fichiers d'une photo envoyée depuis l'admin (jamais les photos d'origine)
function deleteUploaded(url) {
  if (!url || !url.startsWith('/uploads/specialites/')) return
  const file = path.join(UPLOAD_DIR, path.basename(url))
  fs.promises.unlink(file).catch(() => {})
}

// ---------- Upload ----------
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.mimetype)
    cb(ok ? null : new Error('Format non accepté : JPG, PNG, WebP ou AVIF uniquement.'), ok)
  }
})

// Convertit l'image en 2 WebP : grande (1600 px) et vignette (640 px), recadrées en 3:2
async function processImage(buffer, id) {
  const name = `${id}-${Date.now().toString(36)}`
  const base = sharp(buffer, { failOn: 'error' }).rotate()
  const meta = await base.metadata()
  if (!meta.width || !meta.height) throw new Error('Image illisible.')

  await base
    .clone()
    .resize(1600, 1067, { fit: 'cover', position: 'attention', withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(UPLOAD_DIR, `${name}.webp`))
  await base
    .clone()
    .resize(640, 427, { fit: 'cover', position: 'attention' })
    .webp({ quality: 74 })
    .toFile(path.join(UPLOAD_DIR, `${name}-sm.webp`))

  return { image: `/uploads/specialites/${name}.webp`, thumb: `/uploads/specialites/${name}-sm.webp` }
}

// ---------- Routes publiques ----------
const publicFields = (s) => ({
  slug: s.slug,
  name: s.name,
  aliases: s.aliases || [],
  category: s.category,
  icon: s.icon,
  tagline: s.tagline,
  description: s.description,
  procedures: s.procedures || [],
  highlight: Boolean(s.highlight),
  image: s.image || null,
  thumb: s.thumb || s.image || null
})

const publicRouter = express.Router()

publicRouter.get('/', async (_req, res) => {
  res.set('Cache-Control', 'no-cache')
  res.json((await sorted()).filter((s) => s.visible !== false).map(publicFields))
})

publicRouter.get('/:slug', async (req, res) => {
  const s = await db.specialties.findOne({ slug: String(req.params.slug) })
  if (s && s.visible === false) return res.status(404).json({ error: 'Spécialité introuvable.' })
  if (!s) return res.status(404).json({ error: 'Spécialité introuvable.' })
  res.json(publicFields(s))
})

// ---------- Routes admin ----------
const adminRouter = express.Router()
adminRouter.use(requireAdmin)

adminRouter.get('/', async (_req, res) => res.json(await sorted()))

adminRouter.post('/', async (req, res) => {
  const { data, errors } = sanitize(req.body || {})
  if (errors.length) return res.status(400).json({ error: errors.join(' ') })
  const all = await sorted()
  data.slug = await uniqueSlug(data.slug || slugify(data.name))
  data.order = all.length ? (all[all.length - 1].order ?? all.length) + 1 : 0
  data.aliases = data.aliases || []
  data.image = null
  data.thumb = null
  const created = await db.specialties.insert(data)
  res.status(201).json(created)
})

adminRouter.patch('/:id', async (req, res) => {
  const current = await db.specialties.get(req.params.id)
  if (!current) return res.status(404).json({ error: 'Introuvable.' })
  const { data, errors } = sanitize(req.body || {}, true)
  if (errors.length) return res.status(400).json({ error: errors.join(' ') })
  if (data.slug) data.slug = await uniqueSlug(data.slug, current.id)
  // Garde l'ancien nom comme alias pour que les avis déjà liés restent associés
  if (data.name && data.name !== current.name) {
    const aliases = new Set([...(current.aliases || []), current.name])
    aliases.delete(data.name)
    data.aliases = [...aliases].slice(0, 10)
  }
  const updated = await db.specialties.update(current.id, data)
  res.json(updated)
})

// Réordonne : body = { ids: [id1, id2, ...] }
adminRouter.post('/reorder', async (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids : []
  for (let i = 0; i < ids.length; i++) {
    await db.specialties.update(String(ids[i]), { order: i })
  }
  res.json(await sorted())
})

adminRouter.post('/:id/image', (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err) {
      const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Image trop lourde (10 Mo maximum).' : err.message
      return res.status(400).json({ error: msg })
    }
    const current = await db.specialties.get(req.params.id)
    if (!current) return res.status(404).json({ error: 'Introuvable.' })
    if (!req.file) return res.status(400).json({ error: 'Aucune image reçue.' })
    try {
      const urls = await processImage(req.file.buffer, current.id)
      deleteUploaded(current.image)
      deleteUploaded(current.thumb)
      const updated = await db.specialties.update(current.id, urls)
      res.json(updated)
    } catch (e) {
      console.error('[specialites] Traitement image :', e.message)
      res.status(400).json({ error: "Impossible de lire cette image. Essayez un autre fichier." })
    }
  })
})

adminRouter.delete('/:id/image', async (req, res) => {
  const current = await db.specialties.get(req.params.id)
  if (!current) return res.status(404).json({ error: 'Introuvable.' })
  deleteUploaded(current.image)
  deleteUploaded(current.thumb)
  const updated = await db.specialties.update(current.id, { image: null, thumb: null })
  res.json(updated)
})

adminRouter.delete('/:id', async (req, res) => {
  const current = await db.specialties.get(req.params.id)
  if (!current) return res.status(404).json({ error: 'Introuvable.' })
  deleteUploaded(current.image)
  deleteUploaded(current.thumb)
  await db.specialties.remove(current.id)
  res.json({ ok: true })
})

module.exports = { publicRouter, adminRouter, UPLOAD_ROOT: path.join(db.DATA_DIR, 'uploads') }
