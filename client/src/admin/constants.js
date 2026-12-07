export const QUOTE_STATUSES = {
  nouveau: { label: 'Nouveau', dot: 'bg-accent', chip: 'bg-accent-soft text-accent' },
  en_cours: { label: 'En cours', dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-700' },
  devis_envoye: { label: 'Devis envoyé', dot: 'bg-brand', chip: 'bg-sky-soft text-brand' },
  confirme: { label: 'Confirmé', dot: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-700' },
  annule: { label: 'Annulé', dot: 'bg-slate-400', chip: 'bg-slate-100 text-slate-500' }
}

export const MESSAGE_STATUSES = {
  nouveau: { label: 'Non lu', dot: 'bg-accent', chip: 'bg-accent-soft text-accent' },
  lu: { label: 'Lu', dot: 'bg-brand', chip: 'bg-sky-soft text-brand' },
  traite: { label: 'Traité', dot: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-700' }
}

export const REVIEW_STATUSES = {
  en_attente: { label: 'À valider', dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-700' },
  approuve: { label: 'Publié', dot: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-700' },
  refuse: { label: 'Refusé', dot: 'bg-slate-400', chip: 'bg-slate-100 text-slate-500' }
}

export const CLIENT_STATUSES = {
  en_cours: { label: 'En cours', dot: 'bg-brand', chip: 'bg-sky-soft text-brand' },
  en_attente: { label: 'En attente', dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-700' },
  termine: { label: 'Terminé', dot: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-700' },
  annule: { label: 'Annulé', dot: 'bg-slate-400', chip: 'bg-slate-100 text-slate-500' }
}

export const fmtDate = (iso, withTime = true) =>
  new Date(iso).toLocaleString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {})
  })

export const timeAgo = (iso) => {
  const s = Math.round((Date.now() - new Date(iso)) / 1000)
  if (s < 60) return "à l'instant"
  const m = Math.round(s / 60); if (m < 60) return `il y a ${m} min`
  const h = Math.round(m / 60); if (h < 24) return `il y a ${h} h`
  const d = Math.round(h / 24); if (d < 30) return `il y a ${d} j`
  return fmtDate(iso, false)
}

export const waLink = (phone, text = '') => {
  const digits = String(phone || '').replace(/\D/g, '').replace(/^00/, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

// Export CSV (séparateur ; pour Excel en français)
export function downloadCSV(filename, rows, columns) {
  const escape = (v) => `"${String(v ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`
  const lines = [columns.map((c) => escape(c.label)).join(';')]
  rows.forEach((r) => lines.push(columns.map((c) => escape(c.get(r))).join(';')))
  const blob = new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
