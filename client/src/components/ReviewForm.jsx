import { useEffect, useState } from 'react'
import { X, Star, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { useSpecialtyNames } from '../lib/useSpecialties.js'

const LABELS = ['', 'Décevant', 'Moyen', 'Bien', 'Très bien', 'Excellent']

const empty = { name: '', email: '', country: '', specialty: '', rating: 0, text: '', consent: false, website: '' }

export default function ReviewForm({ open, onClose, defaultSpecialty = '' }) {
  const [form, setForm] = useState(empty)
  const SPECIALTIES = useSpecialtyNames()
  const [hover, setHover] = useState(0)
  const [status, setStatus] = useState(null) // null | sending | success | error
  const [error, setError] = useState('')

  // Spécialité pré-sélectionnée quand le formulaire est ouvert depuis une page spécialité
  useEffect(() => {
    if (open && defaultSpecialty) setForm((f) => (f.specialty ? f : { ...f, specialty: defaultSpecialty }))
  }, [open, defaultSpecialty])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const close = () => {
    onClose()
    if (status === 'success') {
      setForm(empty)
      setStatus(null)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!form.rating) {
      setError('Merci de choisir une note de 1 à 5 étoiles.')
      setStatus('error')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/avis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Une erreur est survenue, veuillez réessayer.')
      setStatus('success')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  const shown = hover || form.rating

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="review-title">
      <div className="absolute inset-0 bg-navy-dark/50 backdrop-blur-sm" onClick={close} />

      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8">
        <button onClick={close} aria-label="Fermer" className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-navy">
          <X className="h-5 w-5" />
        </button>

        {status === 'success' ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-5 text-2xl font-extrabold text-navy">Merci pour votre avis&nbsp;!</h3>
            <p className="mx-auto mt-2 max-w-sm text-slate-600">
              Il sera publié sur le site après vérification par notre équipe.
            </p>
            <button onClick={close} className="btn-navy mt-8">Fermer</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <div>
              <h3 id="review-title" className="text-2xl font-extrabold text-navy">Laisser un avis</h3>
              <p className="mt-1 text-sm text-slate-500">Partagez votre expérience avec USMA Assistance.</p>
            </div>

            {/* Note en étoiles */}
            <div>
              <p className="label">Votre note *</p>
              <div className="flex items-center gap-3" onMouseLeave={() => setHover(0)}>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      type="button"
                      key={i}
                      onMouseEnter={() => setHover(i)}
                      onClick={() => setForm((f) => ({ ...f, rating: i }))}
                      aria-label={`${i} étoile${i > 1 ? 's' : ''}`}
                      aria-pressed={form.rating === i}
                      className="rounded-lg p-0.5 transition-transform hover:scale-110"
                    >
                      <Star className={`h-9 w-9 transition-colors ${i <= shown ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-300'}`} />
                    </button>
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-600">{LABELS[shown]}</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="r-name" className="label">Nom affiché *</label>
                <input id="r-name" name="name" value={form.name} onChange={update} required maxLength={60} placeholder="Ex. Awa D." className="input" />
              </div>
              <div>
                <label htmlFor="r-country" className="label">Pays</label>
                <input id="r-country" name="country" value={form.country} onChange={update} maxLength={80} placeholder="Ex. Sénégal" className="input" />
              </div>
              <div>
                <label htmlFor="r-specialty" className="label">Intervention / soin</label>
                <select id="r-specialty" name="specialty" value={form.specialty} onChange={update} className="input">
                  <option value="">— Facultatif —</option>
                  {SPECIALTIES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="r-email" className="label">Email (non publié)</label>
                <input id="r-email" type="email" name="email" value={form.email} onChange={update} maxLength={160} placeholder="Pour vous recontacter" className="input" />
              </div>
            </div>

            <div>
              <label htmlFor="r-text" className="label">Votre avis *</label>
              <textarea
                id="r-text"
                name="text"
                value={form.text}
                onChange={update}
                required
                minLength={20}
                maxLength={1500}
                rows={5}
                placeholder="Accueil, accompagnement, clinique, séjour…"
                className="input resize-none"
              />
              <p className="mt-1 text-right text-xs text-slate-400">{form.text.length}/1500</p>
            </div>

            {/* Champ piège pour les robots : invisible pour les humains */}
            <input type="text" name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <label className="flex items-start gap-3 text-xs text-slate-500">
              <input type="checkbox" name="consent" checked={form.consent} onChange={update} required className="mt-0.5 h-4 w-4 rounded accent-brand" />
              J'accepte que mon avis, mon nom affiché, mon pays et mon intervention soient publiés sur le site d'USMA après validation. Mon email ne sera jamais publié. *
            </label>

            {status === 'error' && (
              <p className="flex items-center gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent">
                <AlertCircle className="h-4 w-4 shrink-0" /> {error}
              </p>
            )}

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full !py-3.5 disabled:opacity-60">
              {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Envoi…</> : <><Send className="h-4 w-4" /> Publier mon avis</>}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
