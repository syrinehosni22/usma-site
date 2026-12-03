import { useState } from 'react'
import {
  FileText, Send, CheckCircle2, AlertCircle, Loader2, ClipboardCheck, PhoneCall, Plane,
  Clock, Lock
} from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { whatsappLink } from '../lib/config.js'

const specialties = [
  'Chirurgie esthétique / plastique',
  'Greffe de cheveux',
  'Dentisterie esthétique',
  'Chirurgie orthopédique',
  'Chirurgie cardiovasculaire',
  'Chirurgie viscérale & digestive',
  'Neurochirurgie',
  'Ophtalmologie',
  'ORL',
  'Urologie',
  'Gynécologie-obstétrique',
  'FIV — Fécondation in vitro',
  'Bilan / check-up médical',
  'Autre'
]

const extraServices = [
  'Hébergement',
  'Accueil & transfert aéroport',
  'Transport médicalisé',
  'Assistance visa',
  'Billets d\'avion',
  'Accompagnateur / interprète'
]

const steps = [
  { icon: ClipboardCheck, title: 'Décrivez votre besoin', text: 'Remplissez le formulaire en 2 minutes.' },
  { icon: PhoneCall, title: 'Étude par notre équipe', text: 'Un conseiller médical analyse votre dossier.' },
  { icon: FileText, title: 'Recevez votre devis', text: 'Devis détaillé et gratuit sous 24 à 48h.' },
  { icon: Plane, title: 'Votre séjour organisé', text: 'Nous prenons en charge tout le reste.' }
]

const empty = {
  name: '',
  email: '',
  phone: '',
  country: '',
  specialty: '',
  services: [],
  date: '',
  companions: '0',
  details: '',
  consent: false
}

export default function QuoteForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const toggleService = (s) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s]
    }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  // Progression du formulaire (champs obligatoires remplis)
  const required = [form.name, form.email, form.phone, form.specialty, form.consent]
  const progress = Math.round((required.filter(Boolean).length / required.length) * 100)

  const whatsappText = [
    'Bonjour USMA, je souhaite obtenir un devis.',
    form.name && `Nom : ${form.name}`,
    form.country && `Pays : ${form.country}`,
    form.specialty && `Intervention : ${form.specialty}`,
    form.services.length && `Services : ${form.services.join(', ')}`,
    form.date && `Date souhaitée : ${form.date}`,
    form.details && `Détails : ${form.details}`
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <section id="devis" className="noise relative isolate overflow-hidden bg-navy-950 py-28 lg:py-36">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute -right-40 top-20 -z-10 h-[460px] w-[460px] animate-aurora rounded-full bg-brand/30 blur-[120px]" aria-hidden="true" />
      <div className="absolute -left-32 bottom-0 -z-10 h-80 w-80 animate-aurora rounded-full bg-accent/20 blur-[120px] [animation-delay:-7s]" aria-hidden="true" />

      <div className="container-x relative grid gap-12 lg:grid-cols-[0.85fr,1.15fr]">
        {/* Colonne gauche */}
        <div className="reveal">
          <span className="eyebrow-light">Devis gratuit</span>
          <h2 className="mt-5 text-[2.1rem] font-light leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
            Votre devis <span className="serif-accent text-sky">personnalisé</span>, en 2 minutes
          </h2>
          <p className="mt-6 text-[15px] font-light leading-relaxed text-white/60">
            Décrivez votre projet de soins&nbsp;: notre équipe vous propose une offre complète
            (intervention, hébergement, transferts) sans engagement.
          </p>

          <ol className="mt-10 space-y-6">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="reveal group flex gap-4" style={{ '--d': `${i * 90}ms` }}>
                <div className="relative">
                  <div className="icon-tile bg-white/5 text-sky ring-1 ring-white/15 transition-all duration-500 group-hover:bg-sky group-hover:text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  {i < steps.length - 1 && (
                    <span className="absolute left-1/2 top-12 h-6 w-px -translate-x-1/2 bg-white/15" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-white">
                    <span className="mr-2 font-serif italic text-accent">0{i + 1}</span>
                    {title}
                  </p>
                  <p className="text-sm font-light text-white/55">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 backdrop-blur">
            <Clock className="h-5 w-5 text-sky" />
            <p className="flex-1 text-sm text-white/80">Besoin d'une réponse immédiate&nbsp;?</p>
            <a
              href={whatsappLink('Bonjour USMA, je souhaite obtenir un devis.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-whatsapp !px-5 !py-2.5 text-white hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" /> Écrire sur WhatsApp
            </a>
          </div>
        </div>

        {/* Formulaire */}
        <div className="reveal relative rounded-[2rem] bg-white p-6 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] sm:p-10" style={{ '--d': '150ms' }}>
          {status === 'success' ? (
            <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="mt-6 text-3xl font-light tracking-tight text-ink">Demande envoyée&nbsp;!</h3>
              <p className="mt-3 max-w-sm text-slate-600">
                Merci pour votre confiance. Un conseiller USMA vous contactera sous 24 à 48h avec
                votre devis personnalisé.
              </p>
              <button onClick={() => setStatus(null)} className="btn-navy mt-8">
                Nouvelle demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-ink">Formulaire de devis</h3>
                  <p className="text-sm font-light text-slate-500">Les champs marqués * sont obligatoires</p>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 sm:flex">
                  <Lock className="h-3 w-3" /> Confidentiel
                </span>
              </div>

              <div className="-mt-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
                  <span>Progression</span>
                  <span className={progress === 100 ? 'text-emerald-600' : ''}>{progress}%</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand to-accent transition-all duration-700 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-name" className="label">Nom complet *</label>
                  <input id="q-name" name="name" value={form.name} onChange={update} required placeholder="Votre nom" className="input" />
                </div>
                <div>
                  <label htmlFor="q-email" className="label">Email *</label>
                  <input id="q-email" type="email" name="email" value={form.email} onChange={update} required placeholder="votre@email.com" className="input" />
                </div>
                <div>
                  <label htmlFor="q-phone" className="label">Téléphone / WhatsApp *</label>
                  <input id="q-phone" type="tel" name="phone" value={form.phone} onChange={update} required placeholder="+216 XX XXX XXX" className="input" />
                </div>
                <div>
                  <label htmlFor="q-country" className="label">Pays de résidence</label>
                  <input id="q-country" name="country" value={form.country} onChange={update} placeholder="Ex. Sénégal, France…" className="input" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="q-specialty" className="label">Type d'intervention / soin *</label>
                  <select id="q-specialty" name="specialty" value={form.specialty} onChange={update} required className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10">
                    <option value="">Sélectionnez une spécialité</option>
                    {specialties.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="label">Services complémentaires</legend>
                <div className="flex flex-wrap gap-2">
                  {extraServices.map((s) => {
                    const on = form.services.includes(s)
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggleService(s)}
                        aria-pressed={on}
                        className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                          on
                            ? 'scale-[1.03] border-ink bg-ink text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-ink hover:text-ink'
                        }`}
                      >
                        {s}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-date" className="label">Date souhaitée</label>
                  <input id="q-date" type="date" name="date" value={form.date} onChange={update} className="input" />
                </div>
                <div>
                  <label htmlFor="q-comp" className="label">Accompagnant(s)</label>
                  <select id="q-comp" name="companions" value={form.companions} onChange={update} className="input">
                    {['0', '1', '2', '3+'].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="q-details" className="label">Décrivez votre besoin</label>
                <textarea
                  id="q-details"
                  name="details"
                  value={form.details}
                  onChange={update}
                  rows={4}
                  placeholder="Antécédents, examens déjà réalisés, questions…"
                  className="input resize-none"
                />
              </div>

              <label className="flex items-start gap-3 text-xs text-slate-500">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={update}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand"
                />
                J'accepte que mes données soient utilisées par USMA uniquement pour traiter ma demande de devis. *
              </label>

              {status === 'error' && (
                <p className="flex items-center gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent">
                  <AlertCircle className="h-4 w-4" /> Une erreur est survenue. Réessayez ou envoyez votre demande via WhatsApp.
                </p>
              )}

              <div className="grid gap-3 sm:grid-cols-[1fr,auto]">
                <button type="submit" disabled={status === 'sending'} className="btn-primary !py-3.5 disabled:opacity-60">
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours…
                    </>
                  ) : (
                    <>
                      Envoyer ma demande de devis <Send className="btn-arrow h-4 w-4" />
                    </>
                  )}
                </button>
                <a
                  href={whatsappLink(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-whatsapp/40 !py-3.5 text-[#128C7E] hover:bg-whatsapp hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Via WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
