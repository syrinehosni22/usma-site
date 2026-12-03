import { ClipboardList, PlaneLanding, Hotel, Ambulance, Stethoscope, HeartPulse, Check } from 'lucide-react'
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
  const red = index % 2 === 1
  return (
    <article
      id={s.id}
      className="reveal group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-card"
    >
      <div
        className={`absolute right-0 top-0 h-28 w-28 translate-x-10 -translate-y-10 rounded-full opacity-60 transition-transform duration-500 group-hover:scale-150 ${
          red ? 'bg-accent-soft' : 'bg-sky-soft'
        }`}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <div
          className={`icon-tile h-14 w-14 text-white shadow-lg ${
            red ? 'bg-gradient-to-br from-accent to-accent-dark' : 'bg-gradient-to-br from-brand to-navy'
          }`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.8} />
        </div>
        <span className="text-4xl font-extrabold text-slate-100">0{index + 1}</span>
      </div>

      <h3 className="relative mt-6 text-xl font-bold text-navy">{s.title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>

      <ul className="relative mt-5 space-y-2.5 border-t border-slate-100 pt-5">
        {s.items.map((it) => (
          <li key={it} className="flex items-start gap-2.5 text-sm text-slate-700">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${red ? 'bg-accent-soft text-accent' : 'bg-sky-soft text-brand'}`}>
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {it}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative bg-slate-50/70 py-24">
      <div className="container-x">
        <SectionHeader eyebrow="Nos services" title="Nos prestations complètes">
          Un accompagnement complet et professionnel à chaque étape de votre parcours médical en
          Tunisie. De votre arrivée à votre retour, nous prenons soin de vous.
        </SectionHeader>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Card key={s.title} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
