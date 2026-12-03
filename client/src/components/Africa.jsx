import { Globe, Building2, UsersRound, MapPin } from 'lucide-react'
import Marquee from './Marquee.jsx'
import Counter from './Counter.jsx'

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
    <section id="partenariats" className="overflow-hidden bg-[#F7FAFD] py-28 lg:py-36">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr,1fr]">
          <div className="reveal">
            <span className="eyebrow">Réseau international</span>
            <h2 className="section-title">
              Connected. Committed. <span className="serif-accent text-accent">Caring for Africa.</span>
            </h2>
          </div>
          <p className="reveal text-[15px] font-light leading-relaxed text-slate-500" style={{ '--d': '120ms' }}>
            USMA collabore avec les meilleures institutions médicales, des gouvernements et des
            communautés à travers l'Afrique pour renforcer les systèmes de santé et offrir une
            excellence médicale sans frontières.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-200/70 sm:grid-cols-3">
          {networkStats.map(({ icon: Icon, value, label }, i) => (
            <div key={label} className="reveal group flex items-center gap-5 bg-white p-7" style={{ '--d': `${i * 100}ms` }}>
              <div className="icon-tile border border-slate-200 text-accent transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-4xl font-extralight tracking-[-0.04em] text-ink"><Counter value={value} /></p>
                <p className="text-sm font-light text-slate-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carrousel continu des partenaires */}
      <div className="reveal mt-14">
        <Marquee speed="60s">
          {partners.map((p) => (
            <div key={p.country} className="group relative mx-2.5 h-[340px] w-[280px] shrink-0 overflow-hidden rounded-[1.5rem] bg-slate-200 sm:w-[320px]">
              <img
                src={p.img}
                alt={`Partenariat USMA - ${p.country}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <MapPin className="h-3 w-3" /> {p.country}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                <h3 className="font-serif text-3xl italic text-white">{p.country}</h3>
                <p className="mt-1 text-sm font-light text-white/75">{p.desc}</p>
              </div>
            </div>
          ))}
        </Marquee>
      </div>

      <div className="mt-6">
        <Marquee speed="45s" reverse>
          {countries.map((c) => (
            <span key={c} className="mx-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-light text-slate-600">
              {c}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
