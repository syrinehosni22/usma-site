import { Users, Cpu, Route, Award } from 'lucide-react'

const points = [
  {
    icon: Users,
    title: 'Équipe médicale qualifiée',
    text: 'Professionnels expérimentés et disponibles pour vous'
  },
  {
    icon: Cpu,
    title: 'Technologie moderne',
    text: 'Équipements médicaux de dernière génération'
  },
  {
    icon: Route,
    title: 'Service complet',
    text: 'Accompagnement de A à Z de votre parcours médical'
  }
]

export default function About() {
  return (
    <section id="about" className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
      <div className="reveal relative">
        <div className="absolute -left-6 -top-6 hidden sm:block h-40 w-40 rounded-3xl bg-sky-soft" aria-hidden="true" />
        <div className="absolute -bottom-6 -right-6 hidden sm:block h-40 w-40 rounded-3xl bg-accent-soft" aria-hidden="true" />
        <img
          src="/images/about-section.webp"
          alt="Réception d'une clinique partenaire USMA"
          className="relative h-[460px] w-full rounded-3xl object-cover shadow-card"
        />
        <div className="absolute -bottom-8 left-8 flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-card">
          <div className="icon-tile bg-accent text-white">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-navy leading-none">1999</p>
            <p className="text-xs font-medium text-slate-500">Au service de votre santé</p>
          </div>
        </div>
      </div>

      <div className="reveal">
        <span className="eyebrow">Qui sommes-nous</span>
        <h2 className="section-title">USMA, société de tourisme médical</h2>

        <p className="mt-6 text-slate-600 leading-relaxed">
          L'Union des Services Médicaux et d'Assistance (USMA), fondée par M. Fethi Bourguiba, est
          implantée en Tunisie et accompagne ses patients dans le choix des meilleures cliniques,
          hôpitaux, médecins et solutions d'hébergement.
        </p>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Grâce à notre équipe médicale et paramédicale hautement qualifiée,{' '}
          <span className="font-semibold text-navy">disponible 24h/24 et 7j/7</span>, nous
          conseillons, informons et assistons nos patients tout au long de leur séjour.
        </p>

        <p className="mt-4 text-slate-600 leading-relaxed">
          En collaboration avec des professeurs universitaires, des praticiens de toutes
          disciplines et des cliniques modernes dotées de technologies de pointe, nous offrons un
          service alliant{' '}
          <span className="font-semibold text-accent">
            expertise médicale, innovation et rapport qualité-prix optimal
          </span>
          .
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="icon-tile h-11 w-11 bg-sky-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-sm font-bold text-navy">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
