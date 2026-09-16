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
  {
    country: 'Nigeria',
    desc: 'Partenariat clinique et formation médicale',
    img: '/images/nigeria-clinique.avif'
  },
  {
    country: 'la Guinée',
    desc: 'Coopération médicale internationale',
    img: '/images/guinee-clinique.jpeg'
  },
  {
    country: 'Mali',
    desc: 'Partenariat clinique et formation médicale',
    img: '/images/mali-clinique.png'
  },
  {
    country: 'Burkina Faso',
    desc: 'Coopération médicale internationale',
    img: '/images/burkina-faso-clinique.jpeg'
  },
  {
    country: 'Gabon',
    desc: 'Partenariat clinique et formation médicale',
    img: '/images/gabon-clinique.jpeg'
  }
]

const countries = [
  'Sénégal', 'Mali', 'Burkina Faso', "Côte d'Ivoire", 'Ghana', 'Togo',
  'Cameroun', 'Niger', 'RD Congo', 'Rwanda', 'Kenya'
]

const networkStats = [
  { value: '20+', label: 'Pays engagés' },
  { value: '100+', label: 'Partenaires & institutions' },
  { value: '50+', label: 'Programmes de santé livrés' },
  { value: 'Millions', label: 'de vies impactées' }
]

const bottomStats = [
  { value: '20+', label: 'Pays partenaires en Afrique' },
  { value: '100+', label: 'Institutions médicales' },
  { value: '1000+', label: 'Professionnels de santé' }
]

export default function Africa() {
  return (
    <section id="partenariats" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy">Nos Partenariats en Afrique</h2>
        <div className="section-title-underline" />
        <p className="mt-4 text-gray-600">
          USMA collabore avec les meilleures institutions médicales à travers l'Afrique pour offrir
          une excellence médicale sans frontières.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        {partners.map((p) => (
          <div key={p.country} className="relative rounded-2xl overflow-hidden shadow-lg group">
            <img
              src={p.img}
              alt={`Partenariat USMA - ${p.country}`}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white text-xl font-extrabold">{p.country}</h3>
              <p className="text-white/85 text-sm mt-1">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-white border border-gray-100 shadow-lg p-8">
        <div className="grid lg:grid-cols-[1fr,auto] gap-8 items-center">
          <div>
            <p className="text-navy font-extrabold text-2xl leading-tight">
              Connected. <span className="text-accent">Committed.</span>
              <br />
              Caring for Africa.
            </p>
            <p className="mt-4 text-gray-600 text-sm leading-relaxed max-w-lg">
              USMA collabore avec des gouvernements, des institutions de santé et des communautés à
              travers l'Afrique pour renforcer les systèmes de santé et améliorer des vies grâce à
              la collaboration, l'innovation et un impact durable.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {countries.map((c) => (
                <span
                  key={c}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-navy/5 text-navy border border-navy/10"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {networkStats.map((s) => (
              <div key={s.label} className="bg-gray-50 rounded-xl px-6 py-5 text-center min-w-[140px]">
                <p className="text-2xl font-extrabold text-accent">{s.value}</p>
                <p className="text-xs text-gray-600 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {bottomStats.map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-xl py-6 text-center">
            <p className="text-3xl font-extrabold text-accent">{s.value}</p>
            <p className="text-sm text-gray-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
