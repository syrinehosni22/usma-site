import { Phone, Mail, MapPin, ArrowUp, ArrowRight } from 'lucide-react'
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons.jsx'
import { CONTACT, whatsappLink } from '../lib/config.js'

const columns = [
  {
    title: 'Nous connaître',
    links: [
      { label: 'Qui sommes-nous', href: '/#about' },
      { label: 'Nos services', href: '/#services' },
      { label: 'Nos valeurs', href: '/#values' },
      { label: 'Nos partenariats', href: '/#partenariats' },
      { label: 'Avis de nos patients', href: '/#avis' },
      { label: 'Demander un devis', href: '/#devis' }
    ]
  },
  {
    title: 'Nos prestations',
    links: [
      { label: 'Accompagnement médical', href: '/#accompagnement-medical' },
      { label: 'Assistance administrative', href: '/#assistance-administrative' },
      { label: 'Hébergement', href: '/#hebergement-adapte' },
      { label: 'Accueil & transfert', href: '/#accueil-transfert' },
      { label: 'Transport médical', href: '/#transport-medical' }
    ]
  }
]

// Remplacez "#" par les URLs de vos réseaux sociaux
const socials = [
  { label: 'Facebook', href: '#', Icon: FacebookIcon },
  { label: 'Instagram', href: '#', Icon: InstagramIcon },
  { label: 'LinkedIn', href: '#', Icon: LinkedInIcon }
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Bandeau CTA */}
      <div className="container-x">
        <div className="relative -translate-y-1/2 overflow-hidden rounded-3xl bg-gradient-to-r from-accent to-accent-dark px-8 py-10 shadow-glow sm:px-12">
          <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
          <div className="relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h3 className="text-2xl font-extrabold sm:text-3xl">Prêt à démarrer votre parcours de soins&nbsp;?</h3>
              <p className="mt-2 text-white/85">Devis gratuit et sans engagement sous 24 à 48h.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/#devis" className="btn bg-white text-accent hover:-translate-y-0.5">
                Demander un devis <ArrowRight className="h-4 w-4" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x -mt-6 grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr,1fr,1fr,1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo-usma.png" alt="Logo USMA Assistance" className="h-16 w-16 rounded-full" />
            <div>
              <p className="text-xl font-extrabold">USMA</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky">Assistance</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            L'excellence médicale au service de votre santé en Tunisie, depuis 1999.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition hover:bg-brand hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-5 text-sm font-bold uppercase tracking-wider text-white">{col.title}</p>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/60 transition-colors hover:text-sky">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Contact</p>
          <ul className="space-y-4 text-sm text-white/70">
            <li>
              <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone className="h-4 w-4 text-sky" /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4 text-sky" /> {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
              <span>{CONTACT.address.join(', ')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-xs text-white/50 sm:text-left">
            © {new Date().getFullYear()} USMA — Union des Services Médicaux et d'Assistance. Tous droits réservés.
          </p>
          <a href="#" className="flex items-center gap-2 text-xs font-semibold text-white/60 hover:text-white">
            Haut de page <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
