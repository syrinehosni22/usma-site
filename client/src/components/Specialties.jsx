import { useState } from 'react'

const tabs = {
  Chirurgie: [
    { icon: '👶', label: 'Chirurgie infantile' },
    { icon: '😊', label: 'Chirurgie maxillo-faciale' },
    { icon: '🦷', label: 'Chirurgie orale' },
    { icon: '🦴', label: 'Chirurgie orthopédique & traumatologique' },
    { icon: '❤️', label: 'Chirurgie thoracique & cardiovasculaire' },
    { icon: '🩸', label: 'Chirurgie vasculaire' },
    { icon: '🔬', label: 'Chirurgie viscérale & digestive' },
    { icon: '🤰', label: 'Gynécologie-obstétrique' },
    { icon: '🧠', label: 'Neurochirurgie' },
    { icon: '👁️', label: 'Ophtalmologie' },
    { icon: '👂', label: 'Oto-rhino-laryngologie (ORL)' },
    { icon: '⚕️', label: 'Urologie' },
    { 
  icon: '🔬', 
  label: (
    <>
      <span style={{ color: '#e91e63', fontSize: '24px', fontWeight: 'bold' }}>
        FIV
      </span>{' '}
      Fécondation in vitro
    </>
  ) 
}
  ],
  Médecine: [
    { icon: '🫀', label: 'Cardiologie' },
    { icon: '🩺', label: 'Médecine interne' },
    { icon: '🧬', label: 'Endocrinologie' },
    { icon: '🫁', label: 'Pneumologie' },
    { icon: '🧠', label: 'Neurologie' },
    { icon: '🦴', label: 'Rhumatologie' },
    { icon: '🩹', label: 'Dermatologie' },
    { icon: '🧒', label: 'Pédiatrie' },
    { icon: '🧓', label: 'Gériatrie' }
  ],
  Esthétique: [
    { icon: '💉', label: 'Médecine esthétique' },
    { icon: '✨', label: 'Chirurgie plastique' },
    { icon: '💇', label: 'Greffe de cheveux' },
    { icon: '🦷', label: 'Dentisterie esthétique' },
    { icon: '🧴', label: 'Soins de la peau' }
  ],
  Biologie: [
    { icon: '🧪', label: 'Analyses biologiques' },
    { icon: '🩻', label: 'Imagerie médicale' },
    { icon: '🧬', label: 'Génétique médicale' },
    { icon: '🔬', label: 'Anatomo-pathologie' }
  ]
}

const tabOrder = Object.keys(tabs)

export default function Specialties() {
  const [active, setActive] = useState('Chirurgie')

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy">Nos Spécialités Médicales</h2>
        <div className="section-title-underline" />
        <p className="mt-4 text-gray-600">
          Une couverture complète de toutes les disciplines médicales et chirurgicales. Nos
          professionnels qualifiés offrent une expertise reconnue dans chaque domaine de la santé.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {tabOrder.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
              active === t
                ? 'bg-accent text-white border-accent'
                : 'bg-white text-navy border-navy/30 hover:border-navy'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tabs[active].map((item, i) => (
          <div
            key={item.label}
            className={`flex items-center gap-3 rounded-xl px-5 py-4 ${
              i % 2 === 0 ? 'bg-blue-50' : 'bg-rose-50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm font-semibold text-navy">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-br from-navy to-navy-light rounded-2xl px-6 sm:px-12 py-10 text-center">
        <h3 className="text-xl sm:text-2xl font-extrabold text-white">
          Expertise Médicale de Haut Niveau
        </h3>
        <p className="mt-4 max-w-2xl mx-auto text-white/90 leading-relaxed">
          Nos médecins et spécialistes sont sélectionnés parmi les meilleurs professionnels de
          santé en Tunisie et à l'international. Chaque intervention bénéficie de protocoles
          rigoureux et d'une technologie médicale de pointe.
        </p>
      </div>
    </section>
  )
}
