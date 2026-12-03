import { useState, useRef, useLayoutEffect } from 'react'
import {
  Baby, Smile, SmilePlus, Bone, HeartPulse, Droplet, Activity, Venus, Brain, Eye, Ear,
  ShieldPlus, FlaskConical, Heart, Stethoscope, Dna, Wind, Accessibility, Bandage,
  PersonStanding, Syringe, Sparkles, Scissors, Leaf, TestTube, ScanLine, Microscope,
  Pill, Wand2, ArrowRight
} from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from '../lib/spotlight.js'

const tabs = {
  Chirurgie: {
    icon: Activity,
    items: [
      { icon: Baby, label: 'Chirurgie infantile' },
      { icon: Smile, label: 'Chirurgie maxillo-faciale' },
      { icon: SmilePlus, label: 'Chirurgie orale' },
      { icon: Bone, label: 'Chirurgie orthopédique & traumatologique' },
      { icon: HeartPulse, label: 'Chirurgie thoracique & cardiovasculaire' },
      { icon: Droplet, label: 'Chirurgie vasculaire' },
      { icon: Activity, label: 'Chirurgie viscérale & digestive' },
      { icon: Venus, label: 'Gynécologie-obstétrique' },
      { icon: Brain, label: 'Neurochirurgie' },
      { icon: Eye, label: 'Ophtalmologie' },
      { icon: Ear, label: 'Oto-rhino-laryngologie (ORL)' },
      { icon: ShieldPlus, label: 'Urologie' },
      { icon: FlaskConical, label: 'FIV — Fécondation in vitro', highlight: true }
    ]
  },
  Médecine: {
    icon: Stethoscope,
    items: [
      { icon: Heart, label: 'Cardiologie' },
      { icon: Stethoscope, label: 'Médecine interne' },
      { icon: Dna, label: 'Endocrinologie' },
      { icon: Wind, label: 'Pneumologie' },
      { icon: Brain, label: 'Neurologie' },
      { icon: Bone, label: 'Rhumatologie' },
      { icon: Bandage, label: 'Dermatologie' },
      { icon: Baby, label: 'Pédiatrie' },
      { icon: Accessibility, label: 'Gériatrie' }
    ]
  },
  Esthétique: {
    icon: Sparkles,
    items: [
      { icon: Syringe, label: 'Médecine esthétique' },
      { icon: Wand2, label: 'Chirurgie plastique' },
      { icon: Scissors, label: 'Greffe de cheveux' },
      { icon: SmilePlus, label: 'Dentisterie esthétique' },
      { icon: Leaf, label: 'Soins de la peau' }
    ]
  },
  Biologie: {
    icon: Microscope,
    items: [
      { icon: TestTube, label: 'Analyses biologiques' },
      { icon: ScanLine, label: 'Imagerie médicale' },
      { icon: Dna, label: 'Génétique médicale' },
      { icon: Microscope, label: 'Anatomo-pathologie' }
    ]
  }
}

const tabOrder = Object.keys(tabs)

export default function Specialties() {
  const [active, setActive] = useState('Chirurgie')
  const btnRefs = useRef({})
  const [pill, setPill] = useState({ left: 0, width: 0 })

  // Indicateur glissant sous l'onglet actif
  useLayoutEffect(() => {
    const update = () => {
      const el = btnRefs.current[active]
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, top: el.offsetTop, height: el.offsetHeight })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [active])

  return (
    <section id="specialites" className="container-x py-28 lg:py-36">
      <SectionHeader
        eyebrow="Spécialités"
        title={<>Toutes les disciplines, <span className="serif-accent text-brand">un seul interlocuteur</span></>}
      >
        Une couverture complète de toutes les disciplines médicales et chirurgicales. Nos
        professionnels qualifiés offrent une expertise reconnue dans chaque domaine de la santé.
      </SectionHeader>

      <div className="reveal mt-12 flex justify-center">
        <div role="tablist" className="relative inline-flex flex-wrap justify-center gap-1 rounded-full border border-slate-200/80 bg-white p-1.5">
          <span
            className="absolute rounded-full bg-ink shadow-md transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{ left: pill.left, width: pill.width, top: pill.top, height: pill.height }}
            aria-hidden="true"
          />
          {tabOrder.map((t) => {
            const Icon = tabs[t].icon
            const isActive = active === t
            return (
              <button
                key={t}
                ref={(el) => (btnRefs.current[t] = el)}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t)}
                className={`relative z-10 flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-500 hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4" /> {t}
                <span className={`rounded-full px-1.5 text-[10px] ${isActive ? 'bg-white/15' : 'bg-slate-100'}`}>
                  {tabs[t].items.length}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div key={active} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tabs[active].items.map(({ icon: Icon, label, highlight }, i) => (
          <div
            key={label}
            onMouseMove={spotlight}
            style={{ animationDelay: `${i * 45}ms` }}
            className={`spotlight group relative flex animate-fade-up items-center gap-4 overflow-hidden rounded-2xl px-5 py-4 transition-all duration-300 ${
              highlight
                ? 'spotlight-dark bg-gradient-to-r from-accent to-accent-dark text-white shadow-glow'
                : 'border border-slate-200/70 bg-white hover:border-brand/30 hover:shadow-soft'
            }`}
          >
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-500 group-hover:rotate-[-8deg] ${
                highlight ? 'bg-white/15 text-white' : 'bg-sky-soft text-brand group-hover:bg-brand group-hover:text-white'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className={`text-sm font-medium ${highlight ? 'text-white' : 'text-ink'}`}>{label}</span>
            <ArrowRight className={`ml-auto h-4 w-4 shrink-0 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${highlight ? 'text-white' : 'text-accent'}`} />
          </div>
        ))}
      </div>

      <div className="reveal mt-16 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-slate-200/70 bg-gradient-to-r from-sky-soft to-white p-8 md:flex-row md:items-center md:p-10">
        <div className="flex items-start gap-5">
          <div className="icon-tile h-12 w-12 bg-white text-brand shadow-sm">
            <Pill className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight text-ink">Expertise médicale de haut niveau</h3>
            <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-slate-500">
              Nos médecins et spécialistes sont sélectionnés parmi les meilleurs professionnels de
              santé en Tunisie et à l'international. Chaque intervention bénéficie de protocoles
              rigoureux et d'une technologie médicale de pointe.
            </p>
          </div>
        </div>
        <a href="#devis" className="btn-navy shrink-0">
          Estimer mon intervention <ArrowRight className="btn-arrow h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
