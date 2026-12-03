import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { CONTACT, whatsappLink } from '../lib/config.js'

const info = [
  { icon: MapPin, title: 'Adresse', lines: CONTACT.address },
  { icon: Phone, title: 'Téléphone', lines: [CONTACT.phoneDisplay], href: CONTACT.phoneHref },
  { icon: Mail, title: 'Email', lines: [CONTACT.email], href: `mailto:${CONTACT.email}` },
  { icon: Clock, title: 'Disponibilité', lines: ['24h/24 — 7j/7', 'Notre équipe est toujours disponible'] }
]

const empty = { name: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="container-x py-28 lg:py-36">
      <SectionHeader eyebrow="Contact" title={<>Parlons de <span className="serif-accent text-brand">votre projet</span></>}>
        Pour toute demande d'information, prise de rendez-vous ou assistance, notre équipe est à
        votre écoute.
      </SectionHeader>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr,1.3fr]">
        <div className="reveal space-y-4">
          {info.map(({ icon: Icon, title, lines, href }) => {
            const content = (
              <>
                <div className="icon-tile bg-sky-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{title}</p>
                  {lines.map((l) => (
                    <p key={l} className="font-medium text-ink">{l}</p>
                  ))}
                </div>
              </>
            )
            const cls =
              'group flex items-center gap-4 rounded-2xl border border-slate-200/70 bg-white p-5 transition-all duration-300 hover:translate-x-1 hover:border-brand/30 hover:shadow-soft'
            return href ? (
              <a key={title} href={href} className={cls}>{content}</a>
            ) : (
              <div key={title} className={cls}>{content}</div>
            )
          })}

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl bg-whatsapp p-5 text-white transition-all duration-300 hover:translate-x-1 hover:shadow-[0_14px_34px_-12px_rgba(37,211,102,0.6)]"
          >
            <div className="icon-tile bg-white/20">
              <WhatsAppIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">WhatsApp</p>
              <p className="font-medium">Discutez avec nous maintenant</p>
            </div>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="reveal rounded-[1.75rem] border border-slate-200/70 bg-[#F7FAFD] p-6 sm:p-8" style={{ '--d': '120ms' }}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="label">Nom complet *</label>
              <input id="c-name" name="name" value={form.name} onChange={handleChange} required placeholder="Votre nom" className="input" />
            </div>
            <div>
              <label htmlFor="c-email" className="label">Email *</label>
              <input id="c-email" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="votre@email.com" className="input" />
            </div>
            <div>
              <label htmlFor="c-phone" className="label">Téléphone</label>
              <input id="c-phone" type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+216 XX XXX XXX" className="input" />
            </div>
            <div>
              <label htmlFor="c-subject" className="label">Sujet</label>
              <input id="c-subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Sujet de votre demande" className="input" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="c-message" className="label">Message *</label>
              <textarea id="c-message" name="message" value={form.message} onChange={handleChange} required rows={6} placeholder="Votre message…" className="input resize-none" />
            </div>
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-navy mt-6 w-full !py-3.5 disabled:opacity-60">
            {status === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours…
              </>
            ) : (
              <>
                Envoyer le message <Send className="btn-arrow h-4 w-4" />
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-600">
              <CheckCircle2 className="h-4 w-4" /> Message envoyé avec succès !
            </p>
          )}
          {status === 'error' && (
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-accent">
              <AlertCircle className="h-4 w-4" /> Une erreur est survenue, veuillez réessayer.
            </p>
          )}
        </form>
      </div>

      <div className="reveal mt-10 h-96 overflow-hidden rounded-[1.75rem] border border-slate-200/70 grayscale-[30%] transition duration-700 hover:grayscale-0">
        <iframe
          title="Localisation USMA"
          src="https://www.google.com/maps?q=Avenue%20Hedi%20Nouira%2C%20Ennasr%202%2C%20Ariana%2C%20Tunisie&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
