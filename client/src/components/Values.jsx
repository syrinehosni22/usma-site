import { BadgeCheck, ShieldCheck, HeartHandshake, Check, Quote } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from '../lib/spotlight.js'

const values = [
  {
    icon: BadgeCheck,
    title: 'Qualité des soins',
    desc: 'Excellence médicale à chaque étape de votre parcours',
    items: ['Technologies médicales de pointe', 'Professionnels hautement qualifiés', 'Protocoles de soins internationaux', 'Résultats garantis et mesurables']
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité garantie',
    desc: 'Votre bien-être est notre priorité absolue',
    items: ['Protocoles rigoureux et normalisés', 'Suivi médical constant', 'Environnement sécurisé et stérile', 'Assurance et couverture complète'],
    featured: true
  },
  {
    icon: HeartHandshake,
    title: 'Respect & compassion',
    desc: 'Chaque patient est unique et mérite une attention particulière',
    items: ['Écoute bienveillante', 'Prise en charge personnalisée', 'Environnement rassurant', 'Soutien émotionnel constant']
  }
]

export default function Values() {
  return (
    <section id="values" className="container-x py-28 lg:py-36">
      <SectionHeader
        eyebrow="Nos valeurs"
        title={<>Trois piliers, <span className="serif-accent text-brand">une mission</span></>}
      >
        Chez USMA, nous plaçons l'humain au cœur de notre mission. Notre engagement repose sur
        trois piliers fondamentaux qui guident chacune de nos actions.
      </SectionHeader>

      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        {values.map(({ icon: Icon, title, desc, items, featured }, i) => (
          <div
            key={title}
            onMouseMove={spotlight}
            style={{ '--d': `${i * 120}ms` }}
            className={`reveal spotlight group relative overflow-hidden rounded-[1.75rem] p-8 transition-all duration-500 hover:-translate-y-1.5 sm:p-10 ${
              featured
                ? 'spotlight-dark bg-gradient-to-br from-navy to-navy-dark text-white shadow-card'
                : 'border border-slate-200/70 bg-white hover:border-brand/30 hover:shadow-card'
            }`}
          >
            {featured && <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/40 blur-3xl" />}
            <div className="relative">
              <div className={`icon-tile h-14 w-14 rounded-2xl transition-transform duration-500 group-hover:-rotate-6 ${featured ? 'bg-white/10 text-sky ring-1 ring-white/15' : 'bg-sky-soft text-brand'}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className={`mt-8 text-2xl font-medium tracking-tight ${featured ? 'text-white' : 'text-ink'}`}>{title}</h3>
              <p className={`mt-2 text-sm font-light ${featured ? 'text-white/60' : 'text-slate-500'}`}>{desc}</p>
              <div className={`my-7 h-px ${featured ? 'bg-white/10' : 'bg-slate-200/70'}`} />
              <ul className="space-y-3">
                {items.map((it) => (
                  <li key={it} className={`flex items-center gap-3 text-sm ${featured ? 'text-white/80' : 'text-slate-600'}`}>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full ${featured ? 'bg-sky/15 text-sky' : 'bg-accent-soft text-accent'}`}>
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <figure className="reveal relative mx-auto mt-24 max-w-4xl text-center">
        <Quote className="mx-auto h-10 w-10 text-accent/70" />
        <blockquote className="mt-6 font-serif text-3xl leading-snug text-ink sm:text-[2.6rem]">
          Chaque geste, chaque décision, vise à assurer le{' '}
          <em className="text-brand">confort et la confiance</em> de ceux qui nous choisissent.
        </blockquote>
        <figcaption className="mt-6 text-sm font-light text-slate-500">
          Votre santé est notre responsabilité, votre satisfaction est notre succès.
          <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">Notre engagement envers vous</span>
        </figcaption>
      </figure>
    </section>
  )
}
