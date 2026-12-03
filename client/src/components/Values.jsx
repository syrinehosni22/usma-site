import { BadgeCheck, ShieldCheck, HeartHandshake, Check } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const values = [
  {
    icon: BadgeCheck,
    title: 'Qualité des soins',
    desc: 'Excellence médicale à chaque étape de votre parcours',
    items: [
      'Technologies médicales de pointe',
      'Professionnels hautement qualifiés',
      'Protocoles de soins internationaux',
      'Résultats garantis et mesurables'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité garantie',
    desc: 'Votre bien-être est notre priorité absolue',
    items: [
      'Protocoles rigoureux et normalisés',
      'Suivi médical constant',
      'Environnement sécurisé et stérile',
      'Assurance et couverture complète'
    ],
    featured: true
  },
  {
    icon: HeartHandshake,
    title: 'Respect & compassion',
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
  { value: '20+', label: "Années d'excellence", sub: 'Depuis la fondation par M. Fethi Bourguiba' },
  { value: '10K+', label: 'Patients satisfaits', sub: 'Témoignages de confiance et de gratitude' },
  { value: '100%', label: 'Taux de satisfaction', sub: 'Engagement de qualité et de service' }
]

export default function Values() {
  return (
    <section id="values" className="bg-gradient-to-b from-white to-sky-soft/60 pb-24">
      <div className="container-x">
        <SectionHeader eyebrow="Nos valeurs" title="Nos valeurs fondamentales">
          Chez USMA, nous plaçons l'humain au cœur de notre mission. Notre engagement repose sur
          trois piliers fondamentaux qui guident chacune de nos actions.
        </SectionHeader>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, desc, items, featured }) => (
            <div
              key={title}
              className={`reveal relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                featured
                  ? 'bg-navy text-white shadow-card lg:-mt-4 lg:mb-4'
                  : 'border border-slate-100 bg-white shadow-sm hover:shadow-card'
              }`}
            >
              <div
                className={`icon-tile h-14 w-14 ${
                  featured ? 'bg-accent text-white' : 'bg-sky-soft text-brand'
                }`}
              >
                <Icon className="h-7 w-7" strokeWidth={1.8} />
              </div>
              <h3 className={`mt-6 text-xl font-bold ${featured ? 'text-white' : 'text-navy'}`}>
                {title}
              </h3>
              <p className={`mt-2 text-sm ${featured ? 'text-white/75' : 'text-slate-600'}`}>{desc}</p>
              <ul className="mt-6 space-y-3">
                {items.map((it) => (
                  <li
                    key={it}
                    className={`flex items-center gap-3 text-sm ${featured ? 'text-white/90' : 'text-slate-700'}`}
                  >
                    <Check className={`h-4 w-4 shrink-0 ${featured ? 'text-sky' : 'text-accent'}`} strokeWidth={3} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-16 grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm sm:grid-cols-3">
          {bottomStats.map((s, i) => (
            <div
              key={s.label}
              className={`p-8 text-center ${i > 0 ? 'border-t border-slate-100 sm:border-l sm:border-t-0' : ''}`}
            >
              <p className="bg-gradient-to-r from-navy to-brand bg-clip-text text-5xl font-extrabold text-transparent">
                {s.value}
              </p>
              <p className="mt-2 font-bold text-navy">{s.label}</p>
              <p className="mt-1 text-sm text-slate-500">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 rounded-3xl bg-gradient-to-r from-navy to-brand px-8 py-10 text-center sm:px-14">
          <h3 className="text-2xl font-extrabold text-white">Notre engagement envers vous</h3>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/85">
            Chaque geste, chaque décision, vise à assurer le{' '}
            <span className="font-semibold text-sky">confort et la confiance</span> de ceux qui
            nous choisissent. Votre santé est notre responsabilité, votre satisfaction est notre
            succès.
          </p>
        </div>
      </div>
    </section>
  )
}
