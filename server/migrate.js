// Au démarrage :
//  1. importe dans MongoDB les données de l'ancien fichier DATA_DIR/db.json (une seule fois),
//  2. remplit les spécialités avec les 31 spécialités d'origine si la collection est vide.
const fs = require('fs')
const path = require('path')
const db = require('./db')

async function importLegacyFile() {
  const file = path.join(db.DATA_DIR, 'db.json')
  if (!fs.existsSync(file)) return

  let data
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (err) {
    console.error('[migration] db.json illisible, import ignoré :', err.message)
    return
  }

  const report = []
  for (const name of ['quotes', 'messages', 'reviews', 'specialties']) {
    const list = Array.isArray(data[name]) ? data[name] : []
    if (!list.length) continue
    if ((await db[name].count()) > 0) {
      report.push(`${name} : déjà présent dans MongoDB, non importé`)
      continue
    }
    // L'ancien identifiant est conservé dans « legacyId »
    const n = await db[name].insertMany(list.map((d) => ({ ...d, legacyId: d.id })))
    report.push(`${name} : ${n} importé(s)`)
  }

  // Le fichier est renommé (pas supprimé) pour ne pas être réimporté
  const done = path.join(db.DATA_DIR, `db.json.importe-${new Date().toISOString().slice(0, 10)}`)
  fs.renameSync(file, done)
  console.log(`[migration] Ancien fichier importé dans MongoDB (${report.join(' · ') || 'vide'}). Copie gardée : ${done}`)
}

async function seedCountries() {
  if ((await db.countries.count()) > 0) return
  const seed = require('./seed/countries.json')
  await db.countries.insertMany(seed)
  console.log(`[migration] ${seed.length} pays partenaires initiaux ajoutés`)
}

async function seedSpecialties() {
  if ((await db.specialties.count()) > 0) return
  const seed = require('./seed/specialties.json')
  await db.specialties.insertMany(seed)
  console.log(`[migration] ${seed.length} spécialités initiales ajoutées`)
}

async function runMigrations() {
  await importLegacyFile()
  await seedSpecialties()
  await seedCountries()
}

module.exports = { runMigrations }
