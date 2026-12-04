import { useEffect, useState } from 'react'
import { Menu, X, Phone, Mail, Clock, FileText } from 'lucide-react'
import { CONTACT } from '../lib/config.js'

const links = [
  { label: 'Qui sommes-nous', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Valeurs', href: '/#values' },
  { label: 'Spécialités', href: '/#specialites' },
  { label: 'Partenariats', href: '/#partenariats' },
  { label: 'Avis', href: '/#avis' },
  { label: 'Contact', href: '/#contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Barre supérieure */}
      <div className="hidden md:block bg-navy-950 text-white/80 text-xs">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5 text-sky" /> {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="h-3.5 w-3.5 text-sky" /> {CONTACT.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <Clock className="h-3.5 w-3.5 text-sky" /> Assistance médicale 24h/24 — 7j/7
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div
        className={`transition-all duration-300 ${
          scrolled ? 'bg-white/90 shadow-soft backdrop-blur-xl' : 'bg-white'
        }`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <a href="/" className="flex items-center gap-3 shrink-0" aria-label="USMA Assistance - accueil">
            <img
              src="/logo-usma.png"
              alt="Logo USMA Assistance"
              className="h-14 w-14 rounded-full shadow-md ring-2 ring-white"
            />
            <div className="leading-tight">
              <div className="font-extrabold text-navy text-lg tracking-tight">USMA</div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Assistance
              </div>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-sky-soft hover:text-navy transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-3">
            <a href="/#devis" className="btn-primary !py-2.5">
              <FileText className="h-4 w-4" /> Demander un devis
            </a>
          </div>

          <button
            className="xl:hidden flex h-11 w-11 items-center justify-center rounded-full bg-sky-soft text-navy"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="xl:hidden border-t border-slate-100 bg-white">
            <div className="container-x flex flex-col gap-1 py-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-soft"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a href="/#devis" className="btn-primary mt-2" onClick={() => setOpen(false)}>
                <FileText className="h-4 w-4" /> Demander un devis
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
