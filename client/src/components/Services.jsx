const services = [
  {
    icon: '📋',
    bg: 'blue',
    title: 'Assistance Administrative',
    id: 'assistance-administrative',
    desc: "Gestion complète de votre dossier médical et formalités administratives",
    items: [
      "Assistance pour l'obtention du visa",
      "Réservation des billets d'avion",
      'Dispositions légales et administratives',
      'Suivi de tous les documents'
    ]
  },
  {
    icon: '✈️',
    bg: 'red',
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
    icon: '🏨',
    bg: 'blue',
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
    icon: '🚑',
    bg: 'red',
    title: 'Transport Médical',
    id: 'transport-medical',
    desc: "Solutions de transport adaptées à votre état de santé",
    items: [
      'Évacuations aériennes en avion ambulance',
      'Transport médicalisé en ambulance',
      'Transport en véhicule privé',
      'Disponible 24h/24'
    ]
  },
  {
    icon: '⚕️',
    bg: 'blue',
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
    icon: '💪',
    bg: 'red',
    title: 'Suivi Post-Opératoire',
    id: 'suivi-post-operatoire',
    desc: "Accompagnement médical complet après votre intervention",
    items: [
      'Suivi médical régulier',
      'Soins de bien-être et relaxation',
      'Thermalisme et thalassothérapie',
      'Excursions touristiques'
    ]
  }
]

function Card({ s }) {
  const bgClass =
    s.bg === 'blue'
      ? 'bg-gradient-to-br from-blue-50 to-blue-100/60'
      : 'bg-gradient-to-br from-rose-50 to-rose-100/60'

  return (
    <a id={s.id}>
      <div className={`rounded-2xl p-6 ${bgClass}`} >
        <div className="text-3xl">{s.icon}</div>

        <h3 className="mt-4 font-extrabold text-navy text-lg">
          {s.title}
        </h3>

        <p className="mt-2 text-sm font-semibold text-gray-700">
          {s.desc}
        </p>

        <ul className="mt-4 space-y-2">
          {s.items.map((it) => (
            <li key={it} className="check-item">
              <a
                className="hover:underline"
              >
                {it}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </a>

  )
}

export default function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy">
          Nos Prestations Complètes
        </h2>

        <div className="section-title-underline" />

        <p className="mt-4 text-gray-600">
          Un accompagnement complet et professionnel à chaque étape de votre parcours médical en
          Tunisie. De votre arrivée à votre retour, nous prenons soin de vous.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <Card key={s.title} s={s} />
        ))}
      </div>
    </section>
  )
}