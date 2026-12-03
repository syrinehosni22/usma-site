import { useEffect, useState } from 'react'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import { CONTACT } from '../lib/config.js'

const links = [
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Valeurs', href: '#values' },
  { label: 'Spécialités', href: '#specialites' },
  { label: 'Partenariats', href: '#partenariats' },
  { label: 'Contact', href: '#contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Lien actif selon la section visible
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-3 py-2 transition-all duration-500 sm:pl-3 sm:pr-2 ${
          scrolled || open
            ? 'border-slate-200/70 bg-white/80 shadow-soft backdrop-blur-xl'
            : 'border-white/15 bg-white/5 backdrop-blur-md'
        }`}
      >
        <a href="#" className="flex shrink-0 items-center gap-3" aria-label="USMA Assistance - accueil">
          <img src="/logo-usma.png" alt="Logo USMA Assistance" className="h-11 w-11 rounded-full" />
          <div className={`leading-none transition-colors ${scrolled || open ? 'text-ink' : 'text-white'}`}>
            <div className="text-[15px] font-semibold tracking-tight">USMA</div>
            <div className={`mt-1 text-[10px] font-medium uppercase tracking-[0.3em] ${scrolled || open ? 'text-brand' : 'text-sky'}`}>
              Assistance
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => {
            const isActive = active === l.href
            return (
              <a
                key={l.label}
                href={l.href}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  scrolled
                    ? isActive ? 'bg-sky-soft text-ink' : 'text-slate-500 hover:text-ink'
                    : isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <a
            href={CONTACT.phoneHref}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
              scrolled ? 'text-slate-600 hover:text-ink' : 'text-white/80 hover:text-white'
            }`}
          >
            <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
          </a>
          <a href="#devis" className="btn-primary !py-2.5">
            Devis gratuit <ArrowUpRight className="btn-arrow h-4 w-4" />
          </a>
        </div>

        <button
          className={`flex h-11 w-11 items-center justify-center rounded-full xl:hidden ${
            scrolled || open ? 'bg-ink text-white' : 'bg-white/15 text-white'
          }`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl animate-fade-up rounded-3xl border border-slate-200/70 bg-white/95 p-3 shadow-soft backdrop-blur-xl xl:hidden">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              style={{ animationDelay: `${i * 40}ms` }}
              className="flex animate-fade-up items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium text-ink hover:bg-sky-soft"
              onClick={() => setOpen(false)}
            >
              {l.label}
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>
          ))}
          <a href="#devis" className="btn-primary mt-2 w-full !py-3.5" onClick={() => setOpen(false)}>
            Demander un devis gratuit
          </a>
        </div>
      )}
    </header>
  )
}
