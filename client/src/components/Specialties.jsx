import { useState } from 'react'
import {
  Baby, Smile, SmilePlus, Bone, HeartPulse, Droplet, Activity, Venus, Brain, Eye, Ear,
  ShieldPlus, FlaskConical, Heart, Stethoscope, Dna, Wind, Accessibility, Bandage,
  PersonStanding, Syringe, Sparkles, Scissors, Leaf, TestTube, ScanLine, Microscope,
  Pill, Wand2, ArrowRight
} from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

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

  return (
    <section id="specialites" className="bg-slate-50/70 py-24">
      <div className="container-x">
        <SectionHeader eyebrow="Spécialités" title="Nos spécialités médicales">
          Une couverture complète de toutes les disciplines médicales et chirurgicales. Nos
          professionnels qualifiés offrent une expertise reconnue dans chaque domaine de la santé.
        </SectionHeader>

        <div className="reveal mt-10 flex justify-center">
          <div role="tablist" className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-slate-100">
            {tabOrder.map((t) => {
              const Icon = tabs[t].icon
              const isActive = active === t
              return (
                <button
                  key={t}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(t)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    isActive ? 'bg-navy text-white shadow-md' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {t}
                </button>
              )
            })}
          </div>
        </div>

        <div key={active} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tabs[active].items.map(({ icon: Icon, label, highlight }) => (
            <div
              key={label}
              className={`group flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 ${
                highlight
                  ? 'bg-gradient-to-r from-accent to-accent-dark text-white shadow-glow'
                  : 'bg-white ring-1 ring-slate-100 hover:shadow-card'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                  highlight ? 'bg-white/20 text-white' : 'bg-sky-soft text-brand group-hover:bg-brand group-hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className={`text-sm font-semibold ${highlight ? 'text-white' : 'text-navy'}`}>{label}</span>
            </div>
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
