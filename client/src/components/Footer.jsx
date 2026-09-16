const columns = [
  {
    title: 'Nous connaître',
    links: [
      { label: 'Qui sommes-nous', href: '#about' },
      { label: 'Nos services', href: '#services' },
      { label: 'Nos valeurs', href: '#values' },
      { label: 'Nos Partenariats', href: '#partenariats' },
    ]
  },
  {
    title: 'Nos Prestations',
    links: [
      { label: 'Accompagnement Médical', href: '#accompagnement-medical' },
      { label: 'Assistance Administrative', href: '#assistance-administrative' },
      { label: 'Hébergement', href: '#hebergement-adapte' },
      { label: 'Accueil & Transfert', href: '#accueil-transfert' }
    ]
  }
]

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="text-xl font-extrabold">USMA</p>
          <p className="text-white/60 text-sm">Services Médicaux</p>
          <p className="mt-3 text-white/70 text-sm leading-relaxed">
            L'excellence médicale au service de votre santé en Tunisie.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="font-bold mb-4">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="font-bold mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li>📞 +216 25 423 800</li>
            <li>✉️ usmaennasr@gmail.com</li>
            <li>📍 Tunis, Tunisie</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm text-center sm:text-left">
            © 2026 USMA - Union des Services Médicaux et d'Assistance. Tous droits réservés.
          </p>

          <div className="flex gap-4 text-white/70">
            <a href="#" aria-label="Facebook" className="hover:text-white">f</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">in</a>
            <a href="#" aria-label="Twitter" className="hover:text-white">tw</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
