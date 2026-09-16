const values = [
  {
    icon: '⭐',
    bg: 'blue',
    title: 'Qualité des Soins',
    desc: 'Excellence médicale à chaque étape de votre parcours',
    items: [
      'Technologies médicales de pointe',
      'Professionnels hautement qualifiés',
      'Protocoles de soins internationaux',
      'Résultats garantis et mesurables'
    ]
  },
  {
    icon: '🛡️',
    bg: 'red',
    title: 'Sécurité Garantie',
    desc: 'Votre bien-être est notre priorité absolue',
    items: [
      'Protocoles rigoureux et normalisés',
      'Suivi médical constant',
      'Environnement sécurisé et stérile',
      'Assurance et couverture complète'
    ]
  },
  {
    icon: '❤️',
    bg: 'blue',
    title: 'Respect & Compassion',
    desc: 'Chaque patient est unique et mérite une attention particulière',
    items: [
      'Écoute bienveillante',
      'Prise en charge personnalisée',
      'Environnement rassurant',
      'Soutien émotionnel constant'
    ]
  }
]

const bottomStats = [
  { value: '20+', label: "Années d'Excellence", sub: 'Depuis la fondation par M. Fethi Bourguiba' },
  { value: '10K+', label: 'Patients Satisfaits', sub: 'Témoignages de confiance et de gratitude' },
  { value: '100%', label: 'Taux de Satisfaction', sub: 'Engagement de qualité et de service' }
]

export default function Values() {
  return (
    <section id="values" className="bg-gray-50 py-20 mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy">Nos Valeurs Fondamentales</h2>
          <div className="section-title-underline" />
          <p className="mt-4 text-gray-600">
            Chez USMA, nous plaçons l'humain au cœur de notre mission. Notre engagement repose sur
            trois piliers fondamentaux qui guident chacune de nos actions.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className={`rounded-2xl p-6 ${
                v.bg === 'blue'
                  ? 'bg-gradient-to-br from-blue-50 to-blue-100/60'
                  : 'bg-gradient-to-br from-rose-50 to-rose-100/60'
              }`}
            >
              <div className="text-3xl">{v.icon}</div>
              <h3 className="mt-4 font-extrabold text-navy text-lg">{v.title}</h3>
              <p className="mt-2 text-sm font-semibold text-gray-700">{v.desc}</p>
              <ul className="mt-4 space-y-2">
                {v.items.map((it) => (
                  <li key={it} className="check-item">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gradient-to-br from-navy to-navy-light rounded-2xl px-6 sm:px-12 py-10 text-center">
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Notre Engagement Envers Vous
          </h3>
          <p className="mt-4 max-w-2xl mx-auto text-white/90 leading-relaxed">
            Chaque geste, chaque décision, vise à assurer le{' '}
            <span className="text-accent font-semibold">confort et la confiance</span> de ceux qui
            nous choisissent. Votre santé est notre responsabilité, votre satisfaction est notre
            succès.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {bottomStats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-extrabold text-navy">{s.value}</p>
              <p className="font-semibold text-gray-800 mt-1">{s.label}</p>
              <p className="text-sm text-gray-500 mt-1">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
