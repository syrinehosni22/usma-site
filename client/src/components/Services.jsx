import { ClipboardList, PlaneLanding, Hotel, Ambulance, Stethoscope, HeartPulse, Plus, ArrowRight } from 'lucide-react'
import { spotlight } from '../lib/spotlight.js'
import SectionHeader from './SectionHeader.jsx'

const services = [
  {
    icon: ClipboardList,
    title: 'Assistance Administrative',
    id: 'assistance-administrative',
    desc: 'Gestion complète de votre dossier médical et formalités administratives',
    items: [
      "Assistance pour l'obtention du visa",
      "Réservation des billets d'avion",
      'Dispositions légales et administratives',
      'Suivi de tous les documents'
    ]
  },
  {
    icon: PlaneLanding,
    title: 'Accueil & Transfert',
    id: 'accueil-transfert',
    desc: "Service d'accueil professionnel à votre arrivée en Tunisie",
    items: [
      "Accueil à l'aéroport",
      'Transfert vers votre hébergement',
      'Transport sécurisé et confortable',
      'Assistance personnalisée'
    ]
  },
  {
    icon: Hotel,
    title: 'Hébergement Adapté',
    id: 'hebergement-adapte',
    desc: "Solutions d'hébergement selon vos besoins et votre budget",
    items: [
      'Résidences médicalisées USMA',
      'Hôtels partenaires de qualité',
      'Logements privés meublés',
      'Tarifs avantageux'
    ]
  },
  {
    icon: Ambulance,
    title: 'Transport Médical',
    id: 'transport-medical',
    desc: 'Solutions de transport adaptées à votre état de santé',
    items: [
      'Évacuations aériennes en avion ambulance',
      'Transport médicalisé en ambulance',
      'Transport en véhicule privé',
      'Disponible 24h/24'
    ]
  },
  {
    icon: Stethoscope,
    title: 'Accompagnement Médical',
    id: 'accompagnement-medical',
    desc: 'Coordination avec les meilleurs professionnels de santé',
    items: [
      'Réseau de médecins expérimentés',
      'Cliniques réputées et modernes',
      'Plateaux techniques performants',
      'Tarifs préférentiels négociés'
    ]
  },
  {
    icon: HeartPulse,
    title: 'Suivi Post-Opératoire',
    id: 'suivi-post-operatoire',
    desc: 'Accompagnement médical complet après votre intervention',
    items: [
      'Suivi médical régulier',
      'Soins de bien-être et relaxation',
      'Thermalisme et thalassothérapie',
      'Excursions touristiques'
    ]
  }
]

function Card({ s, index }) {
  const Icon = s.icon
  return (
    <article
      id={s.id}
      onMouseMove={spotlight}
      className="reveal card spotlight group flex flex-col overflow-hidden p-7 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card sm:p-8"
      style={{ '--d': `${(index % 3) * 100}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="icon-tile h-12 w-12 bg-sky-soft text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-navy group-hover:text-white">
          <Icon className="h-[22px] w-[22px]" />
        </div>
        <span className="font-serif text-4xl italic text-slate-200 transition-colors duration-500 group-hover:text-accent/70">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
      <p className="mt-2 text-sm font-light leading-relaxed text-slate-500">{s.desc}</p>

      <ul className="mt-6 flex-1 space-y-2.5">
        {s.items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-[13.5px] text-slate-600">
            <Plus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-500 group-hover:rotate-90" />
            {it}
          </li>
        ))}
      </ul>

      <a href="#devis" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-ink">
        <span className="relative">
          Demander un devis
          <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
        </span>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>

      <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-brand to-accent transition-transform duration-700 group-hover:scale-x-100" />
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative bg-[#F7FAFD] py-28 lg:py-36">
      <div className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_40%)]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="reveal max-w-2xl">
            <span className="eyebrow">Nos services</span>
            <h2 className="section-title">
              Des prestations <span className="serif-accent text-brand">complètes</span>, de A à Z
            </h2>
          </div>
          <p className="reveal max-w-md text-[15px] font-light leading-relaxed text-slate-500" style={{ '--d': '120ms' }}>
            Un accompagnement complet et professionnel à chaque étape de votre parcours médical en
            Tunisie. De votre arrivée à votre retour, nous prenons soin de vous.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Card key={s.title} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
