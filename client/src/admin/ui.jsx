import { useEffect } from 'react'
import { X } from 'lucide-react'

export function StatusChip({ status, map }) {
  const s = map[status] || { label: status, chip: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400' }
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${s.chip}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

export function Card({ className = '', children }) {
  return <div className={`rounded-2xl border border-slate-200/70 bg-white ${className}`}>{children}</div>
}

export function Drawer({ open, onClose, title, children, footer, wide = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy-dark/40 backdrop-blur-sm" onClick={onClose} />
      <aside className={`absolute right-0 top-0 flex h-full w-full flex-col bg-white shadow-2xl ${wide ? 'max-w-2xl' : 'max-w-lg'}`}>
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-bold text-navy">{title}</h2>
          <button onClick={onClose} aria-label="Fermer" className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-navy">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {footer && <div className="border-t border-slate-100 px-6 py-4">{footer}</div>}
      </aside>
    </div>
  )
}

export function Field({ label, children }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="mt-1 text-sm text-navy">{children || <span className="text-slate-300">—</span>}</div>
    </div>
  )
}

export function Empty({ icon: Icon, title, text }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-soft text-brand">
        <Icon className="h-6 w-6" />
      </div>
      <p className="mt-4 font-semibold text-navy">{title}</p>
      <p className="mt-1 max-w-xs text-sm text-slate-500">{text}</p>
    </div>
  )
}
