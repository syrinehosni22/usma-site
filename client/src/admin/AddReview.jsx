import { useState } from 'react'
import { Star, Loader2, Plus, AlertCircle } from 'lucide-react'
import { Drawer } from './ui.jsx'
import { useSpecialtyNames } from '../lib/useSpecialties.js'

const empty = { name: '', country: '', specialty: '', rating: 5, text: '', date: '', status: 'approuve', consent: false, notes: '' }

// Saisie d'un témoignage reçu hors du site (WhatsApp, email, vidéo…)
export default function AddReview({ open, onClose, onCreate }) {
  const [form, setForm] = useState(empty)
  const SPECIALTIES = useSpecialtyNames()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onCreate({ ...form, rating: Number(form.rating) })
      setForm(empty)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title="Ajouter un témoignage"
      footer={
        <button form="add-review" type="submit" disabled={saving} className="btn-navy w-full !py-3 disabled:opacity-60">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Enregistrer le témoignage
        </button>
      }
    >
      <form id="add-review" onSubmit={submit} className="space-y-5">
        <p className="rounded-xl bg-sky-soft px-4 py-3 text-xs leading-relaxed text-navy">
          Pour un témoignage reçu par WhatsApp, email ou en personne. Recopiez les mots du patient
          sans les modifier, et publiez-le uniquement avec son accord.
        </p>

        <div>
          <p className="label">Note *</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <button type="button" key={i} onClick={() => setForm((f) => ({ ...f, rating: i }))} aria-label={`${i} étoile${i > 1 ? 's' : ''}`}>
                <Star className={`h-8 w-8 ${i <= form.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-300'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ar-name" className="label">Nom affiché *</label>
            <input id="ar-name" name="name" value={form.name} onChange={update} required maxLength={60} placeholder="Ex. Moussa T." className="input" />
          </div>
          <div>
            <label htmlFor="ar-country" className="label">Pays</label>
            <input id="ar-country" name="country" value={form.country} onChange={update} maxLength={80} className="input" />
          </div>
          <div>
            <label htmlFor="ar-specialty" className="label">Spécialité</label>
            <select id="ar-specialty" name="specialty" value={form.specialty} onChange={update} className="input">
              <option value="">— Aucune —</option>
              {SPECIALTIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="ar-date" className="label">Date du témoignage</label>
            <input id="ar-date" type="date" name="date" value={form.date} onChange={update} className="input" />
          </div>
        </div>

        <div>
          <label htmlFor="ar-text" className="label">Témoignage *</label>
          <textarea id="ar-text" name="text" value={form.text} onChange={update} required rows={6} maxLength={1500} className="input resize-none" />
        </div>

        <div>
          <label htmlFor="ar-notes" className="label">Note interne (source, contexte)</label>
          <input id="ar-notes" name="notes" value={form.notes} onChange={update} placeholder="Ex. reçu sur WhatsApp le 02/12" className="input" />
        </div>

        <div>
          <p className="label">Statut</p>
          <div className="flex gap-2">
            {[['approuve', 'Publier tout de suite'], ['en_attente', 'Garder à valider']].map(([v, l]) => (
              <button
                type="button"
                key={v}
                onClick={() => setForm((f) => ({ ...f, status: v }))}
                className={`rounded-full border px-4 py-2 text-xs font-semibold ${form.status === v ? 'border-navy bg-navy text-white' : 'border-slate-200 text-slate-600'}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-start gap-3 text-sm text-slate-600">
          <input type="checkbox" name="consent" checked={form.consent} onChange={update} required className="mt-0.5 h-4 w-4 accent-brand" />
          J'ai l'accord du patient pour publier ce témoignage sur le site. *
        </label>

        {error && (
          <p className="flex items-center gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">
            <AlertCircle className="h-4 w-4" /> {error}
          </p>
        )}
      </form>
    </Drawer>
  )
}
