import { useEffect, useState } from 'react'
import {
  ArrowRight, ChevronRight, Check, FileText, Video, Hotel, PlaneLanding, Languages, HeartPulse,
  ClipboardCheck, PhoneCall, Plane, Quote, MapPin, PenLine, MessageSquareHeart, Info, Stethoscope
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import ReviewForm from '../components/ReviewForm.jsx'
import { Stars } from '../components/Testimonials.jsx'
import { SpecialtyCard } from '../components/Specialties.jsx'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import { whatsappLink } from '../lib/config.js'
import useSpecialties, { specialtyLabels } from '../lib/useSpecialties.js'
import { specialtyIcon } from '../lib/specialtyIcons.js'
import useReveal from '../lib/useReveal.js'
import { track } from '../lib/metaPixel.js'

const INCLUDED = [
  { icon: Video, title: 'Avis médical à distance', text: 'Votre dossier est étudié par un spécialiste avant votre départ.' },
  { icon: FileText, title: 'Devis gratuit sous 24–48 h', text: 'Intervention, séjour et services détaillés, sans engagement.' },
  { icon: PlaneLanding, title: 'Accueil & transferts', text: "Prise en charge à l'aéroport et pendant tout le séjour." },
  { icon: Hotel, title: 'Hébergement adapté', text: 'Résidences médicalisées, hôtels partenaires ou logements privés.' },
  { icon: Languages, title: 'Accompagnement personnalisé', text: 'Un interlocuteur dédié, disponible 24h/24 et 7j/7.' },
  { icon: HeartPulse, title: 'Suivi post-opératoire', text: 'Contrôles sur place puis suivi après votre retour.' }
]

const STEPS = [
  { icon: ClipboardCheck, title: 'Envoyez votre dossier', text: 'Formulaire de devis ou WhatsApp, avec vos examens si vous en avez.' },
  { icon: PhoneCall, title: 'Avis du spécialiste', text: 'Le médecin étudie votre dossier et propose une prise en charge.' },
  { icon: FileText, title: 'Devis & organisation', text: 'Vous validez le devis, nous organisons le voyage et le séjour.' },
  { icon: Plane, title: 'Séjour & suivi', text: 'Intervention, convalescence accompagnée, puis suivi à distance.' }
]

function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy">Spécialité introuvable</h1>
      <p className="mt-3 text-slate-500">Cette page n'existe pas ou a été déplacée.</p>
      <a href="/#specialites" className="btn-primary mt-8">Voir toutes les spécialités</a>
    </div>
  )
}

function ReviewCard({ r }) {
  const initials = r.name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  return (
    <article className="flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm">
      <div className="flex items-center justify-between">
        <Stars value={r.rating} />
        <Quote className="h-7 w-7 text-sky" />
      </div>
      <p className="mt-5 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-slate-700">{r.text}</p>
      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-navy text-sm font-bold text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold text-navy">{r.name}</p>
          <p className="flex items-center gap-1 text-xs text-slate-500">
            {r.country && <><MapPin className="h-3 w-3" /> {r.country} · </>}
            {new Date(r.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>
    </article>
  )
}

export default function SpecialtyPage({ slug }) {
  const { specialties, loading } = useSpecialties()
  const s = specialties.find((x) => x.slug === slug)
  const [reviews, setReviews] = useState({ count: 0, average: null, reviews: [] })
  const [reviewOpen, setReviewOpen] = useState(false)
  useReveal()

  useEffect(() => {
    if (loading) return
    if (!s) {
      document.title = 'Spécialité introuvable — USMA Assistance'
      return
    }
    document.title = `${s.name} en Tunisie — USMA Assistance`
    track('ViewContent')
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', `${s.name} en Tunisie avec USMA Assistance : ${s.tagline} Devis gratuit sous 24 à 48 h.`)
    window.scrollTo(0, 0)

    const q = encodeURIComponent(specialtyLabels(s).join('|'))
    fetch(`/api/avis?specialty=${q}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setReviews(d))
      .catch(() => {})
  }, [slug, loading])

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="grid min-h-[60vh] place-items-center text-slate-400">Chargement…</div>
      </div>
    )
  }

  if (!s) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <NotFound />
        <Footer />
      </div>
    )
  }

  const Icon = specialtyIcon(s.icon)
  const related = specialties.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 3)
  const quoteHref = `/?specialite=${s.slug}#devis`
  const waText = `Bonjour USMA, je souhaite obtenir un devis pour : ${s.name}.`

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* En-tête avec photo */}
        <section className="relative isolate overflow-hidden bg-navy-dark">
          {s.image && <img src={s.image} alt={s.name} className="absolute inset-0 -z-20 h-full w-full object-cover" />}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-950/60 to-navy-950/20" />
          <div className="container-x py-16 sm:py-24 lg:py-28">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70">
              <a href="/" className="hover:text-white">Accueil</a>
              <ChevronRight className="h-3.5 w-3.5" />
              <a href="/#specialites" className="hover:text-white">Spécialités</a>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-white">{s.name}</span>
            </nav>

            <div className="mt-8 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky ring-1 ring-white/20 backdrop-blur">
                <Icon className="h-4 w-4" /> {s.category}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {s.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-white/80">{s.tagline}</p>

              {reviews.count > 0 && (
                <a href="#temoignages" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/10 py-2 pl-3 pr-4 text-sm text-white ring-1 ring-white/20 backdrop-blur hover:bg-white/15">
                  <Stars value={reviews.average} />
                  <span><strong>{reviews.average?.toLocaleString('fr-FR')}</strong>/5 · {reviews.count} avis</span>
                </a>
              )}

              <div className="mt-9 flex flex-wrap gap-3">
                <a href={quoteHref} className="btn-primary !px-7 !py-3.5">
                  Demander un devis <ArrowRight className="h-4 w-4" />
                </a>
                <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn bg-whatsapp !px-7 !py-3.5 text-white hover:brightness-95">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Présentation + interventions */}
        <section className="container-x grid gap-12 py-20 lg:grid-cols-[1.4fr,1fr] lg:py-24">
          <div>
            <div className="reveal">
              <span className="eyebrow">Présentation</span>
              <h2 className="section-title !text-3xl sm:!text-4xl">{s.name} en Tunisie</h2>
              {s.description && <p className="mt-6 whitespace-pre-line text-[17px] leading-relaxed text-slate-600">{s.description}</p>}
            </div>

            {s.procedures?.length > 0 && (
            <div className="reveal mt-12">
              <h3 className="flex items-center gap-2 text-xl font-bold text-navy">
                <Stethoscope className="h-5 w-5 text-brand" /> Interventions et soins courants
              </h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.procedures.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3.5 text-sm font-medium text-navy">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Liste indicative. La prise en charge, la durée du séjour et le coût sont définis par le
                médecin après étude de votre dossier.
              </p>
            </div>
            )}
          </div>

          {/* Carte « inclus » */}
          <aside className="reveal lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl bg-navy text-white shadow-card">
              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky">Avec USMA</p>
                <h3 className="mt-2 text-xl font-bold">Votre séjour, organisé de A à Z</h3>
                <ul className="mt-6 space-y-4">
                  {INCLUDED.map(({ icon: I, title, text }) => (
                    <li key={title} className="flex gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky">
                        <I className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{title}</p>
                        <p className="text-xs leading-relaxed text-white/60">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2 border-t border-white/10 bg-navy-dark p-5">
                <a href={quoteHref} className="btn-primary w-full">
                  Devis gratuit — {s.name.length > 22 ? 'cette spécialité' : s.name}
                </a>
                <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn w-full border border-white/20 text-white hover:bg-white hover:text-navy">
                  <WhatsAppIcon className="h-4 w-4" /> Poser une question
                </a>
              </div>
            </div>
          </aside>
        </section>

        {/* Parcours */}
        <section className="bg-slate-50/70 py-20">
          <div className="container-x">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="eyebrow eyebrow-center">Votre parcours</span>
              <h2 className="section-title !text-3xl sm:!text-4xl">4 étapes simples</h2>
            </div>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(({ icon: I, title, text }, i) => (
                <li key={title} className="reveal relative rounded-3xl bg-white p-7 ring-1 ring-slate-100" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="absolute right-6 top-5 text-4xl font-extrabold text-slate-100">0{i + 1}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-soft text-brand">
                    <I className="h-5 w-5" />
                  </span>
                  <p className="mt-5 font-bold text-navy">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Témoignages */}
        <section id="temoignages" className="container-x py-20 lg:py-24">
          <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Témoignages</span>
              <h2 className="section-title !text-3xl sm:!text-4xl">Ils ont choisi USMA</h2>
              {reviews.count > 0 && (
                <div className="mt-4 flex items-center gap-3">
                  <Stars value={reviews.average} size="h-5 w-5" />
                  <span className="text-sm text-slate-500">
                    <strong className="text-navy">{reviews.average?.toLocaleString('fr-FR')}/5</strong> · {reviews.count} avis de patients
                  </span>
                </div>
              )}
            </div>
            <button onClick={() => setReviewOpen(true)} className="btn-navy">
              <PenLine className="h-4 w-4" /> Laisser un avis
            </button>
          </div>

          {reviews.reviews.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.reviews.map((r) => <ReviewCard key={r.id} r={r} />)}
            </div>
          ) : (
            <div className="reveal mt-10 flex flex-col items-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-14 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-soft text-brand">
                <MessageSquareHeart className="h-6 w-6" />
              </span>
              <p className="mt-4 text-lg font-bold text-navy">Soyez le premier à témoigner</p>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                Vous avez été accompagné par USMA pour cette spécialité&nbsp;? Votre expérience aidera
                d'autres patients à faire leur choix.
              </p>
              <button onClick={() => setReviewOpen(true)} className="btn-primary mt-6">
                <PenLine className="h-4 w-4" /> Partager mon expérience
              </button>
            </div>
          )}
        </section>

        {/* Autres spécialités */}
        {related.length > 0 && (
          <section className="bg-slate-50/70 py-20">
            <div className="container-x">
              <div className="reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="eyebrow">{s.category}</span>
                  <h2 className="section-title !text-3xl">Autres spécialités</h2>
                </div>
                <a href="/#specialites" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                  Toutes les spécialités <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => <SpecialtyCard key={r.slug} s={r} />)}
              </div>
            </div>
          </section>
        )}

        {/* Appel à l'action */}
        <section className="container-x py-20">
          <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-navy to-brand px-8 py-14 text-center sm:px-14">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Parlons de votre projet de soins</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Envoyez-nous votre demande : un conseiller USMA vous répond sous 24 à 48 h avec un devis
              détaillé et gratuit.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={quoteHref} className="btn bg-white !px-7 !py-3.5 text-navy hover:-translate-y-0.5">
                Demander un devis <ArrowRight className="h-4 w-4" />
              </a>
              <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-7 !py-3.5">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <div className="h-24" aria-hidden="true" />
      <Footer />
      <WhatsAppButton />
      <ReviewForm open={reviewOpen} onClose={() => setReviewOpen(false)} defaultSpecialty={s.name} />
    </div>
  )
}
