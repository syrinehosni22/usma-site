import { useEffect, useState } from 'react'
import { Globe, Building2, UsersRound, MapPin, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

// Liste affichée en attendant la réponse du serveur (même ordre que la liste initiale de l'admin)
const FALLBACK = [
  { name: 'Guinée', desc: 'Coopération médicale internationale', image: '/images/guinee-clinique.jpeg' },
  { name: "Côte d'Ivoire", desc: 'Partenariat clinique et formation médicale', image: null },
  { name: 'Gabon', desc: 'Partenariat clinique et formation médicale', image: '/images/gabon-clinique.jpeg' },
  { name: 'Nigeria', desc: 'Partenariat clinique et formation médicale', image: '/images/nigeria-clinique.avif' },
  { name: 'Burkina Faso', desc: 'Coopération médicale internationale', image: '/images/burkina-faso-clinique.jpeg' },
  { name: 'Tchad', desc: 'Coopération médicale internationale', image: null },
  { name: 'Mauritanie', desc: 'Partenariat clinique et formation médicale', image: null },
  { name: 'Mali', desc: 'Partenariat clinique et formation médicale', image: '/images/mali-clinique.png' },
  {
    name: 'Cameroun',
    desc: 'Coopération médicale internationale',
    image: 'https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?q=80&w=1000&auto=format&fit=crop'
  }
]

// Grille sans trou : 3 colonnes si le nombre de pays est multiple de 3,
// sinon 4 colonnes avec la 1re carte en double largeur quand ça complète la dernière ligne
function gridLayout(n) {
  if (n % 3 === 0 && n % 4 !== 0) return { cols: 'lg:grid-cols-3', wideFirst: false }
  return { cols: 'lg:grid-cols-4', wideFirst: (n + 1) % 4 === 0 }
}

const networkStats = [
  { icon: Globe, value: '20+', label: 'Pays partenaires en Afrique' },
  { icon: Building2, value: '100+', label: 'Institutions médicales' },
  { icon: UsersRound, value: '1000+', label: 'Professionnels de santé' }
]

export default function Africa() {
  const [partners, setPartners] = useState(FALLBACK)

  useEffect(() => {
    let alive = true
    fetch('/api/pays')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list) => alive && Array.isArray(list) && list.length && setPartners(list))
      .catch(() => {})
    return () => { alive = false }
  }, [])

  const { cols, wideFirst } = gridLayout(partners.length)

  return (
    <section id="partenariats" className="container-x py-24">
      <SectionHeader eyebrow="Réseau international" title="Nos partenariats en Afrique">
        USMA collabore avec les meilleures institutions médicales à travers l'Afrique pour offrir
        une excellence médicale sans frontières.
      </SectionHeader>

      <div className={`mt-14 grid auto-rows-[260px] gap-5 sm:grid-cols-2 ${cols}`}>
        {partners.map((p, i) => (
          <div
            key={p.id || p.name}
            className={`group relative overflow-hidden rounded-3xl shadow-sm ${
              i === 0 && wideFirst ? 'sm:col-span-2' : ''
            }`}
          >
            {p.image ? (
              <img
                src={p.image}
                alt={`Partenariat USMA - ${p.name}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              // Pas encore de photo : fond aux couleurs USMA
              <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-navy via-navy-dark to-navy-950">
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-sky/20 blur-2xl" />
                <Globe className="absolute -bottom-8 -right-8 h-48 w-48 text-white/[0.07] transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" strokeWidth={1} />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-accent" /> {p.name}
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-6">
              <div>
                <h3 className={`font-extrabold text-white ${i === 0 && wideFirst ? 'text-2xl' : 'text-xl'}`}>{p.name}</h3>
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
            {partners.map(({ name: c }) => (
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
