const badges = ['Équipe médicale 24h/24', 'Cliniques modernes', 'Médecins qualifiés']

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="relative bg-cover bg-center"
        style={{
  backgroundImage:
    "linear-gradient(120deg, rgba(10,61,122,0.92) 0%, rgba(10,61,122,0.55) 45%, rgba(10,61,122,0.15) 100%), url('usma-main-img.png')"
}}
      >
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-16">
          <span className="inline-flex items-center gap-2 bg-accent text-white text-xs font-bold px-4 py-2 rounded-full">
            ✓ BIENVENUE À USMA
          </span>

          <h1 className="mt-6 text-white font-extrabold leading-[0.95] text-5xl sm:text-6xl md:text-7xl">
            Se soigner en
            <br />
            <span className="text-white/90">Tunisie</span>
          </h1>

          <p className="mt-4 text-white font-semibold">
            Excellence Médicale • Sécurité Garantie • Confort Assuré
          </p>

          <p className="mt-4 max-w-xl text-white/90 text-sm sm:text-base leading-relaxed">
            L'Union des Services Médicaux et d'Assistance vous accompagne dans le choix des
            meilleures cliniques, hôpitaux et médecins. Notre mission&nbsp;: garantir à chacun des
            soins de haute qualité dans un cadre sûr et confortable.
          </p>

          <div className="mt-6 max-w-xl bg-white/10 border border-white/20 rounded-lg px-5 py-4 text-white/95 text-sm backdrop-blur-sm">
            <span className="text-accent font-bold">24h/24 - 7j/7&nbsp;:</span> Notre équipe
            médicale hautement qualifiée vous conseille, vous informe et vous assiste tout au long
            de votre séjour.
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Commencer votre parcours →
            </a>
            <a
              href="#about"
              className="border border-white text-white font-semibold px-6 py-3 rounded-md hover:bg-white hover:text-navy transition-colors"
            >
              En savoir plus
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {badges.map((b) => (
              <div
                key={b}
                className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm font-semibold"
              >
                <span className="text-accent">✓</span>
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
