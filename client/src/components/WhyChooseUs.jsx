import { Award, Users, ThumbsUp, ArrowRight } from 'lucide-react'

const stats = [
  { icon: Award, value: '20+', label: "Années d'expérience" },
  { icon: Users, value: '10K+', label: 'Patients satisfaits' },
  { icon: ThumbsUp, value: '100%', label: 'Taux de satisfaction' }
]

export default function WhyChooseUs() {
  return (
    <section className="container-x py-24">
      <div className="reveal relative overflow-hidden rounded-[2rem] bg-navy-dark px-6 py-14 sm:px-14">
        <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/40 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow-light">Pourquoi nous choisir</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Pourquoi choisir USMA&nbsp;?
            </h2>
            <p className="mt-5 leading-relaxed text-white/75">
              Depuis sa création par M. Fethi Bourguiba, USMA s'engage à offrir une excellence
              médicale sans compromis. Notre expérience, nos partenariats internationaux et notre
              dévouement envers chaque patient font de nous le leader de l'assistance médicale en
              Tunisie.
            </p>
            <a href="#devis" className="btn-primary mt-8">
              Démarrer mon parcours <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10"
              >
                <Icon className="h-6 w-6 text-sky" />
                <p className="mt-4 text-4xl font-extrabold text-white">{value}</p>
                <p className="mt-1 text-sm text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
