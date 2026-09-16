const points = [
  {
    color: 'blue',
    title: 'Équipe Médicale Qualifiée',
    text: 'Professionnels expérimentés et disponibles pour vous'
  },
  {
    color: 'red',
    title: 'Technologie Moderne',
    text: 'Équipements médicaux de dernière génération'
  },
  {
    color: 'blue',
    title: 'Service Complet',
    text: 'Accompagnement de A à Z de votre parcours médical'
  }
]

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-start">
      <div>
        <img
          src="images/about-section.webp"
          alt="Réception d'une clinique partenaire USMA"
          className="rounded-2xl shadow-lg w-full h-[420px] object-cover"
        />
      </div>

      <div>
        <p className="text-accent font-bold text-sm tracking-wide">QUI SOMMES-NOUS</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
          USMA, société de tourisme médical
        </h2>

        <p className="mt-5 font-semibold text-gray-800">Depuis 1999, au service de votre santé</p>

        <p className="mt-4 text-gray-600 leading-relaxed">
          L'Union des Services Médicaux et d'Assistance (USMA), fondée par M. Fethi Bourguiba, est
          implantée en Tunisie et accompagne ses patients dans le choix des meilleures cliniques,
          hôpitaux, médecins et solutions d'hébergement.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Grâce à notre équipe médicale et paramédicale hautement qualifiée,{' '}
          <span className="font-semibold text-navy">disponible 24h/24 et 7j/7</span>, nous
          conseillons, informons et assistons nos patients tout au long de leur séjour.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed">
          En collaboration avec des professeurs universitaires, des praticiens de toutes
          disciplines et des cliniques modernes dotées de technologies de pointe, nous offrons un
          service alliant{' '}
          <span className="font-semibold text-accent">
            expertise médicale, innovation et rapport qualité-prix optimal
          </span>
          .
        </p>

        <div className="mt-6 space-y-3">
          {points.map((p) => (
            <div
              key={p.title}
              className={`rounded-lg px-5 py-4 border-l-4 ${
                p.color === 'blue'
                  ? 'bg-blue-50 border-navy'
                  : 'bg-rose-50 border-accent'
              }`}
            >
              <p className="font-bold text-navy text-sm">{p.title}</p>
              <p className="text-gray-600 text-sm mt-0.5">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
