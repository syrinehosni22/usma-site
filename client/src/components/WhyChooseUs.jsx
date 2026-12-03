import { ArrowRight } from 'lucide-react'
import Counter from './Counter.jsx'

const stats = [
  { value: '20+', label: "Années d'excellence", sub: 'Depuis la fondation par M. Fethi Bourguiba' },
  { value: '10K+', label: 'Patients satisfaits', sub: 'Témoignages de confiance et de gratitude' },
  { value: '100%', label: 'Taux de satisfaction', sub: 'Engagement de qualité et de service' }
]

export default function WhyChooseUs() {
  return (
    <section className="noise relative isolate overflow-hidden bg-navy-950 py-28 text-white lg:py-32">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] animate-aurora rounded-full bg-brand/35 blur-[120px]" />
      <div className="absolute -bottom-40 left-1/4 -z-10 h-[360px] w-[360px] animate-aurora rounded-full bg-accent/20 blur-[120px] [animation-delay:-8s]" />

      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr,1fr]">
          <div className="reveal">
            <span className="eyebrow-light">Pourquoi nous choisir</span>
            <h2 className="mt-5 text-[2.1rem] font-light leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
              L'excellence médicale, <span className="serif-accent text-sky">sans compromis</span>
            </h2>
          </div>
          <div className="reveal" style={{ '--d': '120ms' }}>
            <p className="text-[15px] font-light leading-relaxed text-white/60">
              Depuis sa création par M. Fethi Bourguiba, USMA s'engage à offrir une excellence
              médicale sans compromis. Notre expérience, nos partenariats internationaux et notre
              dévouement envers chaque patient font de nous le leader de l'assistance médicale en
              Tunisie.
            </p>
            <a href="#devis" className="btn-primary mt-7">
              Démarrer mon parcours <ArrowRight className="btn-arrow h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-20 grid border-t border-white/10 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`reveal group pt-10 sm:px-8 ${i === 0 ? 'sm:pl-0' : 'sm:border-l sm:border-white/10'} ${i > 0 ? 'mt-10 border-t border-white/10 sm:mt-0 sm:border-t-0' : ''}`}
              style={{ '--d': `${i * 120}ms` }}
            >
              <p className="text-6xl font-extralight tracking-[-0.05em] text-white transition-colors duration-500 group-hover:text-sky lg:text-7xl">
                <Counter value={s.value} />
              </p>
              <p className="mt-4 font-medium">{s.label}</p>
              <p className="mt-1 text-sm font-light text-white/50">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
