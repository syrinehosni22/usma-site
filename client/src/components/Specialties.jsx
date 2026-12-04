import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Pill } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { CATEGORIES } from '../lib/specialties.js'
import useSpecialties from '../lib/useSpecialties.js'
import { specialtyIcon, CATEGORY_ICONS } from '../lib/specialtyIcons.js'

export function SpecialtyCard({ s, className = '', style }) {
  const Icon = specialtyIcon(s.icon)
  return (
    <a
      href={`/specialites/${s.slug}`}
      style={style}
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card ${className}`}
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
        {s.thumb || s.image ? (
          <img
            src={s.thumb || s.image}
            alt={s.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-soft to-sky">
            <Icon className="h-14 w-14 text-brand/40" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          className={`absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl shadow-md backdrop-blur ${
            s.highlight ? 'bg-accent text-white' : 'bg-white/90 text-brand'
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        {s.highlight && (
          <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">
            Très demandé
          </span>
        )}
        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-navy opacity-0 shadow-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug text-navy">{s.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{s.tagline}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Découvrir
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  )
}

export default function Specialties() {
  const { specialties } = useSpecialties()
  const categories = CATEGORIES.filter((c) => specialties.some((s) => s.category === c))
  const [active, setActive] = useState(CATEGORIES[0])
  const current = categories.includes(active) ? active : categories[0]
  const items = specialties.filter((s) => s.category === current)

  return (
    <section id="specialites" className="bg-slate-50/70 py-24">
      <div className="container-x">
        <SectionHeader eyebrow="Spécialités" title="Nos spécialités médicales">
          Une couverture complète de toutes les disciplines médicales et chirurgicales. Découvrez
          chaque spécialité, les interventions proposées et l'avis de nos patients.
        </SectionHeader>

        <div className="reveal mt-10 flex justify-center">
          <div role="tablist" className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-slate-100">
            {categories.map((c) => {
              const Icon = CATEGORY_ICONS[c]
              const isActive = current === c
              const count = specialties.filter((s) => s.category === c).length
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(c)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    isActive ? 'bg-navy text-white shadow-md' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {c}
                  <span className={`rounded-full px-1.5 text-[10px] ${isActive ? 'bg-white/20' : 'bg-slate-100'}`}>{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div key={current} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((s, i) => (
            <SpecialtyCard key={s.slug} s={s} className="fade-up" style={{ animationDelay: `${i * 40}ms` }} />
          ))}
        </div>

        <div className="reveal mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-white p-8 shadow-card ring-1 ring-slate-100 md:flex-row md:p-10">
          <div className="flex items-start gap-5">
            <div className="icon-tile h-14 w-14 bg-gradient-to-br from-brand to-navy text-white">
              <Pill className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-navy">Expertise médicale de haut niveau</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Nos médecins et spécialistes sont sélectionnés parmi les meilleurs professionnels de
                santé en Tunisie et à l'international. Chaque intervention bénéficie de protocoles
                rigoureux et d'une technologie médicale de pointe.
              </p>
            </div>
          </div>
          <a href="#devis" className="btn-navy shrink-0">
            Estimer mon intervention <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
