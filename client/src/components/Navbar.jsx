import { useState } from 'react'

const links = [
  { label: 'Qui sommes-nous', href: '#about' },
  { label: 'Nos services', href: '#services' },
  { label: 'Nos valeurs', href: '#values' },
  { label: 'Nos Partenariats', href: '#partenariats' },
  { label: 'Contact', href: '#contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-white font-extrabold text-lg">
            USMA
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-navy text-lg">USMA</div>
            <div className="text-xs text-gray-500 -mt-1">Services Médicaux</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-gray-700 hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden lg:inline-block bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
        >
          Nous contacter
        </a>

        <button
          className="lg:hidden text-navy"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-accent text-white text-sm font-semibold px-5 py-2.5 rounded-md text-center"
            onClick={() => setOpen(false)}
          >
            Nous contacter
          </a>
        </div>
      )}
    </header>
  )
}
