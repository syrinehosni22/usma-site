import { useEffect, useState } from 'react'
import { SPECIALTY_CATALOG } from './specialties.js'

// Catalogue intégré, utilisé seulement si l'API ne répond pas
const FALLBACK = SPECIALTY_CATALOG.map((s) => ({
  ...s,
  aliases: s.aliases || [],
  image: `/images/specialites/${s.slug}.webp`,
  thumb: `/images/specialites/${s.slug}-sm.webp`
}))

let cache = null
let pending = null

function load() {
  if (cache) return Promise.resolve(cache)
  if (!pending) {
    pending = fetch('/api/specialites')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('API'))))
      .then((list) => (Array.isArray(list) ? list : FALLBACK))
      .catch(() => FALLBACK)
      .then((list) => {
        cache = list
        return list
      })
  }
  return pending
}

// Liste des spécialités visibles, gérées depuis l'admin
export default function useSpecialties() {
  const [list, setList] = useState(cache)
  useEffect(() => {
    let alive = true
    load().then((l) => alive && setList(l))
    return () => {
      alive = false
    }
  }, [])
  return { specialties: list || [], loading: !list }
}

// Noms proposés dans les formulaires (devis, avis)
export function useSpecialtyNames() {
  const { specialties } = useSpecialties()
  const names = specialties.map((s) => s.name)
  return [...(names.length ? names : FALLBACK.map((s) => s.name)), 'Bilan / check-up médical', 'Autre']
}

export const specialtyLabels = (s) => [s.name, ...(s.aliases || [])]
