const stats = [
  { value: '20+', label: "Années d'expérience" },
  { value: '10K+', label: 'Patients satisfaits' },
  { value: '100%', label: 'Taux de satisfaction' }
]

export default function WhyChooseUs() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl px-6 sm:px-12 py-12 text-center relative overflow-hidden">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Pourquoi Choisir USMA ?</h2>
        <p className="mt-4 max-w-2xl mx-auto text-white/85 leading-relaxed">
          Depuis sa création par M. Fethi Bourguiba, USMA s'engage à offrir une excellence médicale
          sans compromis. Notre experience, nos partenariats internationaux et notre dévouement
          envers chaque patient font de nous le leader de l'assistance médicale en Tunisie.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="bg-white/10 border border-white/20 rounded-lg py-6">
              <p className="text-3xl font-extrabold text-accent">{s.value}</p>
              <p className="text-white/90 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
