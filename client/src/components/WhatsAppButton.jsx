import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { whatsappLink } from '../lib/config.js'

// Bouton WhatsApp flottant avec bulle d'invitation
export default function WhatsAppButton() {
  const [bubble, setBubble] = useState(false)

  useEffect(() => {
    let dismissed = false
    try {
      dismissed = sessionStorage.getItem('usma-wa-bubble') === '1'
    } catch {
      /* stockage indisponible */
    }
    if (dismissed) return
    const t = setTimeout(() => setBubble(true), 4000)
    return () => clearTimeout(t)
  }, [])

  const closeBubble = () => {
    setBubble(false)
    try {
      sessionStorage.setItem('usma-wa-bubble', '1')
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {bubble && (
        <div className="relative w-64 rounded-2xl bg-white p-4 pr-9 text-sm shadow-card ring-1 ring-slate-100">
          <button
            onClick={closeBubble}
            aria-label="Fermer"
            className="absolute right-2 top-2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="font-bold text-navy">Une question&nbsp;?</p>
          <p className="mt-1 text-slate-600">Nos conseillers vous répondent sur WhatsApp, 24h/24.</p>
          <span className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 bg-white" />
        </div>
      )}

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nous contacter sur WhatsApp"
        onClick={closeBubble}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.6)] transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" aria-hidden="true" />
        <WhatsAppIcon className="relative h-8 w-8" />
      </a>
    </div>
  )
}
