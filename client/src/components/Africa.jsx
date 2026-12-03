import { Globe, Building2, UsersRound, MapPin, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const partners = [
  {
    country: 'Ghana',
    desc: 'Partenariat clinique et formation médicale',
    img: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1000&auto=format&fit=crop'
  },
  {
    country: 'Cameroun',
    desc: 'Coopération médicale internationale',
    img: 'https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?q=80&w=1000&auto=format&fit=crop'
  },
  { country: 'Nigeria', desc: 'Partenariat clinique et formation médicale', img: '/images/nigeria-clinique.avif' },
  { country: 'Guinée', desc: 'Coopération médicale internationale', img: '/images/guinee-clinique.jpeg' },
  { country: 'Mali', desc: 'Partenariat clinique et formation médicale', img: '/images/mali-clinique.png' },
  { country: 'Burkina Faso', desc: 'Coopération médicale internationale', img: '/images/burkina-faso-clinique.jpeg' },
  { country: 'Gabon', desc: 'Partenariat clinique et formation médicale', img: '/images/gabon-clinique.jpeg' }
]

const countries = [
  'Sénégal', 'Mali', 'Burkina Faso', "Côte d'Ivoire", 'Ghana', 'Togo',
  'Cameroun', 'Niger', 'RD Congo', 'Rwanda', 'Kenya'
]

const networkStats = [
  { icon: Globe, value: '20+', label: 'Pays partenaires en Afrique' },
  { icon: Building2, value: '100+', label: 'Institutions médicales' },
  { icon: UsersRound, value: '1000+', label: 'Professionnels de santé' }
]

export default function Africa() {
  return (
    <section id="partenariats" className="container-x py-24">
      <SectionHeader eyebrow="Réseau international" title="Nos partenariats en Afrique">
        USMA collabore avec les meilleures institutions médicales à travers l'Afrique pour offrir
        une excellence médicale sans frontières.
      </SectionHeader>

      <div className="mt-14 grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {partners.map((p, i) => (
          <div
            key={p.country}
            className={`reveal group relative overflow-hidden rounded-3xl shadow-sm ${
              i === 0 ? 'sm:col-span-2' : ''
            }`}
          >
            <img
              src={p.img}
              alt={`Partenariat USMA - ${p.country}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-accent" /> {p.country}
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-6">
              <div>
                <h3 className={`font-extrabold text-white ${i === 0 ? 'text-2xl' : 'text-xl'}`}>{p.country}</h3>
                <p className="mt-1 text-sm text-white/80">{p.desc}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="reveal mt-12 grid gap-10 rounded-3xl border border-slate-100 bg-white p-8 shadow-card lg:grid-cols-[1.2fr,1fr] lg:p-12">
        <div>
          <p className="text-3xl font-extrabold leading-tight text-navy">
            Connected. <span className="text-accent">Committed.</span>
            <br />
            Caring for Africa.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600">
            USMA collabore avec des gouvernements, des institutions de santé et des communautés à
            travers l'Afrique pour renforcer les systèmes de santé et améliorer des vies grâce à la
            collaboration, l'innovation et un impact durable.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {countries.map((c) => (
              <span
                key={c}
                className="rounded-full bg-sky-soft px-3.5 py-1.5 text-xs font-semibold text-navy"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {networkStats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-5 rounded-2xl bg-slate-50 px-6 py-5">
              <div className="icon-tile bg-white text-accent shadow-sm">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-navy">{value}</p>
                <p className="text-sm text-slate-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
