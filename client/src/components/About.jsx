import { Users, Cpu, Route, ArrowUpRight } from 'lucide-react'
import Counter from './Counter.jsx'

const points = [
  { icon: Users, title: 'Équipe médicale qualifiée', text: 'Professionnels expérimentés et disponibles pour vous' },
  { icon: Cpu, title: 'Technologie moderne', text: 'Équipements médicaux de dernière génération' },
  { icon: Route, title: 'Service complet', text: 'Accompagnement de A à Z de votre parcours médical' }
]

export default function About() {
  return (
    <section id="about" className="container-x py-28 lg:py-36">
      <div className="grid items-center gap-16 lg:grid-cols-[1fr,1.05fr]">
        <div className="reveal relative">
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src="/images/about-section.webp"
              alt="Réception d'une clinique partenaire USMA"
              className="h-[440px] w-full object-cover transition-transform duration-[1.5s] hover:scale-105 sm:h-[520px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between rounded-2xl border border-white/20 bg-white/15 p-5 text-white backdrop-blur-xl">
              <div>
                <p className="text-5xl font-light tracking-tight">
                  <Counter value="20+" /> <span className="text-2xl">ans</span>
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/80">Au service de votre santé</p>
              </div>
              <p className="hidden font-serif text-3xl italic sm:block">depuis 1999</p>
            </div>
          </div>
          <div className="absolute -right-4 -top-4 -z-10 hidden h-full w-full rounded-[2rem] border border-brand/25 sm:block" />
        </div>

        <div>
          <div className="reveal">
            <span className="eyebrow">Qui sommes-nous</span>
            <h2 className="section-title">
              USMA, société de <span className="serif-accent text-brand">tourisme médical</span>
            </h2>
          </div>

          <div className="reveal mt-8 space-y-4 text-[15px] font-light leading-relaxed text-slate-600" style={{ '--d': '100ms' }}>
            <p>
              L'Union des Services Médicaux et d'Assistance (USMA), fondée par M. Fethi Bourguiba, est
              implantée en Tunisie et accompagne ses patients dans le choix des meilleures cliniques,
              hôpitaux, médecins et solutions d'hébergement.
            </p>
            <p>
              Grâce à notre équipe médicale et paramédicale hautement qualifiée,{' '}
              <span className="font-medium text-ink">disponible 24h/24 et 7j/7</span>, nous
              conseillons, informons et assistons nos patients tout au long de leur séjour.
            </p>
            <p>
              En collaboration avec des professeurs universitaires, des praticiens de toutes
              disciplines et des cliniques modernes dotées de technologies de pointe, nous offrons un
              service alliant{' '}
              <span className="font-medium text-accent">expertise médicale, innovation et rapport qualité-prix optimal</span>.
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200/80 border-y border-slate-200/80">
            {points.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="reveal group flex items-center gap-5 py-5" style={{ '--d': `${150 + i * 90}ms` }}>
                <div className="icon-tile border border-slate-200 text-brand transition-all duration-500 group-hover:rotate-6 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-ink">{title}</p>
                  <p className="text-sm font-light text-slate-500">{text}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
