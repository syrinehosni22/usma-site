import { useState } from 'react'

const info = [
  {
    icon: '📍',
    title: 'Adresse',
    lines: ['Avenue Hédi Nouira', 'Ennasr 2, Ariana 2037', 'Tunisie']
  },
  {
    icon: '📞',
    title: 'Téléphone',
    lines: ['+216 25 423 800']
  },
  {
    icon: '✉️',
    title: 'Email',
    lines: ['usmaennasr@gmail.com']
  },
  {
    icon: '🕐',
    title: 'Disponibilité',
    lines: ['24h/24 - 7j/7', 'Notre équipe est toujours disponible pour vous']
  }
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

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
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy">Contactez-nous</h2>
        <div className="section-title-underline" />
        <p className="mt-4 text-gray-600">
          Pour toute demande d'information, prise de rendez-vous ou assistance, notre équipe est à
          votre écoute.
        </p>
      </div>

      <div className="mt-12 grid lg:grid-cols-2 gap-10">
        <div className="space-y-8">
          {info.map((i) => (
            <div key={i.title} className="flex gap-4">
              <div className="w-11 h-11 shrink-0 rounded-lg bg-navy flex items-center justify-center text-white text-lg">
                {i.icon}
              </div>
              <div>
                <p className="font-bold text-navy">{i.title}</p>
                {i.lines.map((l) => (
                  <p key={l} className="text-gray-600 text-sm">
                    {l}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8 space-y-5">
          <div>
            <label className="text-sm font-semibold text-gray-700">Nom complet</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Votre nom"
              className="mt-1 w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/40"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="votre@email.com"
              className="mt-1 w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/40"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Téléphone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+216 XX XXX XXX"
              className="mt-1 w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/40"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Sujet</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Sujet de votre demande"
              className="mt-1 w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/40"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Votre message..."
              className="mt-1 w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/40"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 rounded-md transition-colors disabled:opacity-60"
          >
            {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>

          {status === 'success' && (
            <p className="text-sm text-green-600 font-medium">Message envoyé avec succès !</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-600 font-medium">
              Une erreur est survenue, veuillez réessayer.
            </p>
          )}
        </form>
      </div>

      <div className="mt-10 rounded-2xl overflow-hidden shadow-lg h-96">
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
