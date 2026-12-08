// Base de données MongoDB (pilote officiel « mongodb »)
// Adresse : variable MONGODB_URI (par défaut : MongoDB local, base « usma »)
//
// Collections : quotes (devis), messages, reviews (avis), specialties (spécialités), clients (suivi clients),
// countries (pays partenaires du « Réseau international »)
// Chaque document est renvoyé à l'API avec un champ « id » (texte) à la place de « _id ».
const path = require('path')
const { MongoClient, ObjectId } = require('mongodb')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/usma'
// Dossier des fichiers (photos envoyées depuis l'admin, ancien fichier db.json)
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data')

const COLLECTIONS = ['quotes', 'messages', 'reviews', 'specialties', 'clients', 'countries']

let client = null
let database = null

const toDate = (v) => (v instanceof Date ? v : v ? new Date(v) : undefined)

// Document MongoDB -> objet renvoyé à l'API
function toApi(doc) {
  if (!doc) return null
  const { _id, ...rest } = doc
  const out = { id: String(_id), ...rest }
  for (const k of ['createdAt', 'updatedAt']) if (out[k] instanceof Date) out[k] = out[k].toISOString()
  return out
}

const asObjectId = (id) => (typeof id === 'string' && ObjectId.isValid(id) && String(new ObjectId(id)) === id ? new ObjectId(id) : null)

function collection(name) {
  const col = () => {
    if (!database) throw new Error('Base de données non connectée')
    return database.collection(name)
  }
  return {
    name,
    // Liste (par défaut : plus récents d'abord)
    async all(filter = {}, sort = { createdAt: -1 }) {
      const docs = await col().find(filter).sort(sort).toArray()
      return docs.map(toApi)
    },
    async findOne(filter) {
      return toApi(await col().findOne(filter))
    },
    async get(id) {
      const _id = asObjectId(id)
      return _id ? toApi(await col().findOne({ _id })) : null
    },
    async count(filter = {}) {
      return col().countDocuments(filter)
    },
    async insert(data) {
      const now = new Date()
      const doc = { ...data, createdAt: toDate(data.createdAt) || now, updatedAt: toDate(data.updatedAt) || now }
      delete doc.id
      const { insertedId } = await col().insertOne(doc)
      return toApi({ _id: insertedId, ...doc })
    },
    async insertMany(list) {
      if (!list.length) return 0
      const now = new Date()
      const docs = list.map(({ id, ...d }) => ({
        ...d,
        createdAt: toDate(d.createdAt) || now,
        updatedAt: toDate(d.updatedAt) || toDate(d.createdAt) || now
      }))
      const res = await col().insertMany(docs)
      return res.insertedCount
    },
    async update(id, patch) {
      const _id = asObjectId(id)
      if (!_id) return null
      const { id: _ignore, _id: _ignore2, createdAt, ...set } = patch
      const doc = await col().findOneAndUpdate({ _id }, { $set: { ...set, updatedAt: new Date() } }, { returnDocument: 'after' })
      return toApi(doc)
    },
    async remove(id) {
      const _id = asObjectId(id)
      if (!_id) return false
      const { deletedCount } = await col().deleteOne({ _id })
      return deletedCount > 0
    }
  }
}

const store = Object.fromEntries(COLLECTIONS.map((n) => [n, collection(n)]))

async function ensureIndexes() {
  const idx = [
    ['quotes', { createdAt: -1 }],
    ['quotes', { status: 1 }],
    ['messages', { createdAt: -1 }],
    ['reviews', { status: 1, createdAt: -1 }],
    ['reviews', { specialty: 1 }],
    ['specialties', { slug: 1 }, { unique: true }],
    ['specialties', { order: 1 }],
    ['clients', { createdAt: -1 }],
    ['clients', { statut: 1 }],
    ['clients', { nom: 1, prenom: 1 }],
    ['countries', { order: 1 }]
  ]
  for (const [name, keys, opts] of idx) await database.collection(name).createIndex(keys, opts || {})
}

// Connexion. « testDb » permet d'utiliser une base simulée dans les tests.
async function connect(testDb) {
  if (testDb) {
    database = testDb
  } else {
    client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
    await client.connect()
    database = client.db()
  }
  await ensureIndexes()
  return database
}

async function close() {
  if (client) await client.close()
  client = null
  database = null
}

// Adresse affichable sans mot de passe
const safeUri = () => MONGODB_URI.replace(/\/\/([^:/@]+):([^@]+)@/, '//$1:****@')

module.exports = { ...store, store, connect, close, DATA_DIR, MONGODB_URI, safeUri, COLLECTIONS }
