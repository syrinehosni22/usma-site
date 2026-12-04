// Stockage simple et persistant dans un fichier JSON (pas de base de données à installer).
// Emplacement : variable DATA_DIR, sinon server/data/
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data')
const FILE = path.join(DATA_DIR, 'db.json')

let db = { quotes: [], messages: [], reviews: [], specialties: [] }

function load() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true })
    if (fs.existsSync(FILE)) {
      const parsed = JSON.parse(fs.readFileSync(FILE, 'utf8'))
      db = {
        quotes: parsed.quotes || [],
        messages: parsed.messages || [],
        reviews: parsed.reviews || [],
        specialties: parsed.specialties || []
      }
    }
  } catch (err) {
    console.error('[store] Lecture impossible, démarrage avec une base vide :', err.message)
  }
}

// Écriture atomique (fichier temporaire puis renommage) pour ne jamais corrompre la base
let writing = Promise.resolve()
function save() {
  writing = writing.then(
    () =>
      new Promise((resolve) => {
        const tmp = `${FILE}.${process.pid}.tmp`
        fs.writeFile(tmp, JSON.stringify(db, null, 2), (err) => {
          if (err) {
            console.error('[store] Écriture impossible :', err.message)
            return resolve()
          }
          fs.rename(tmp, FILE, (err2) => {
            if (err2) console.error('[store] Renommage impossible :', err2.message)
            resolve()
          })
        })
      })
  )
  return writing
}

function collection(name) {
  if (!db[name]) throw new Error(`Collection inconnue : ${name}`)
  return {
    all: () => [...db[name]].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    get: (id) => db[name].find((x) => x.id === id),
    insert: async (data) => {
      const entry = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...data }
      db[name].push(entry)
      await save()
      return entry
    },
    update: async (id, patch) => {
      const item = db[name].find((x) => x.id === id)
      if (!item) return null
      Object.assign(item, patch, { updatedAt: new Date().toISOString() })
      await save()
      return item
    },
    remove: async (id) => {
      const before = db[name].length
      db[name] = db[name].filter((x) => x.id !== id)
      if (db[name].length !== before) await save()
      return db[name].length !== before
    }
  }
}

load()

module.exports = {
  quotes: collection('quotes'),
  messages: collection('messages'),
  reviews: collection('reviews'),
  specialties: collection('specialties'),
  DATA_DIR
}
