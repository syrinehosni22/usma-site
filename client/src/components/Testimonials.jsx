import { useCallback, useEffect, useRef, useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight, PenLine, MapPin, Stethoscope, MessageSquareHeart } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import ReviewForm from './ReviewForm.jsx'

export function Stars({ value, size = 'h-4 w-4', className = '' }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        // Remplissage partiel (ex. 4,5 → la 5e étoile à moitié)
        const fill = Math.max(0, Math.min(1, value - (i - 1)))
        return (
          <span key={i} className={`relative inline-block ${size}`}>
            <Star className={`absolute inset-0 ${size} fill-slate-200 text-slate-200`} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className={`${size} fill-amber-400 text-amber-400`} />
            </span>
          </span>
        )
      })}
    </div>
  )
}

function ReviewCard({ r }) {
  const [expanded, setExpanded] = useState(false)
  const long = r.text.length > 260
  const initials = r.name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <article className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-card sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
      <div className="flex items-center justify-between">
        <Stars value={r.rating} />
        <Quote className="h-8 w-8 text-sky" />
      </div>
      <p className="mt-5 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
        {long && !expanded ? `${r.text.slice(0, 260).trim()}…` : r.text}
        {long && (
          <button onClick={() => setExpanded(!expanded)} className="ml-1 text-sm font-semibold text-brand hover:underline">
            {expanded ? 'Réduire' : 'Lire la suite'}
          </button>
        )}
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-navy text-sm font-bold text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold text-navy">{r.name}</p>
          <p className="flex flex-wrap items-center gap-x-3 text-xs text-slate-500">
            {r.country && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{r.country}</span>}
            {r.specialty && <span className="flex items-center gap-1"><Stethoscope className="h-3 w-3" />{r.specialty}</span>}
          </p>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-slate-400">
        {new Date(r.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
      </p>
    </article>
  )
}

export default function Testimonials() {
  const [data, setData] = useState({ count: 0, average: null, reviews: [] })
  const [loaded, setLoaded] = useState(false)
  const [open, setOpen] = useState(false)
  const track = useRef(null)

  useEffect(() => {
    fetch('/api/avis')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setData(d))
      .catch(() => {})
      .finally(() => setLoaded(true))
  }, [])

  const scroll = useCallback((dir) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }, [])

  const hasReviews = data.reviews.length > 0

  return (
    <section id="avis" className="bg-gradient-to-b from-white to-sky-soft/60 py-24">
      <div className="container-x">
        <SectionHeader eyebrow="Avis clients" title="Ce que disent nos patients">
          Leur expérience compte autant pour nous que pour les futurs patients. Vous avez été
          accompagné par USMA&nbsp;? Partagez votre avis.
        </SectionHeader>

        <div className="reveal mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:flex-row sm:p-8">
          {hasReviews ? (
            <div className="flex items-center gap-5">
              <p className="text-5xl font-extrabold tracking-tight text-navy">
                {data.average?.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
                <span className="text-xl font-semibold text-slate-400">/5</span>
              </p>
              <div>
                <Stars value={data.average} size="h-5 w-5" />
                <p className="mt-1 text-sm text-slate-500">
                  Basé sur {data.count} avis de patients
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-soft text-brand">
                <MessageSquareHeart className="h-6 w-6" />
              </span>
              <div>
                <p className="font-bold text-navy">{loaded ? 'Soyez le premier à donner votre avis' : 'Chargement des avis…'}</p>
                <p className="text-sm text-slate-500">Votre témoignage aide d'autres patients à faire leur choix.</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            {data.reviews.length > 1 && (
              <div className="hidden gap-2 sm:flex">
                <button onClick={() => scroll(-1)} aria-label="Avis précédents" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-navy hover:bg-navy hover:text-white">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={() => scroll(1)} aria-label="Avis suivants" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-navy hover:bg-navy hover:text-white">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
            <button onClick={() => setOpen(true)} className="btn-primary">
              <PenLine className="h-4 w-4" /> Laisser un avis
            </button>
          </div>
        </div>

        {hasReviews && (
          <div
            ref={track}
            className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {data.reviews.map((r) => (
              <ReviewCard key={r.id} r={r} />
            ))}
          </div>
        )}
      </div>

      <ReviewForm open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
