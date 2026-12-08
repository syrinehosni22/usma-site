import { useCallback, useEffect, useState } from 'react'
import { LayoutDashboard, FileText, Inbox, LogOut, RefreshCw, ExternalLink, Menu, X, Loader2, Star, ArrowRight, Plus, Stethoscope, Users, Globe } from 'lucide-react'
import Login from './Login.jsx'
import Overview from './Overview.jsx'
import RequestList from './RequestList.jsx'
import Details from './Details.jsx'
import ReviewDetails from './ReviewDetails.jsx'
import AddReview from './AddReview.jsx'
import SpecialtiesAdmin from './SpecialtiesAdmin.jsx'
import ClientsAdmin from './ClientsAdmin.jsx'
import CountriesAdmin from './CountriesAdmin.jsx'
import { api, getToken, setToken, AuthError } from './api.js'
import { QUOTE_STATUSES, MESSAGE_STATUSES, REVIEW_STATUSES, fmtDate, downloadCSV } from './constants.js'

const NAV = [
  { key: 'overview', label: "Vue d'ensemble", icon: LayoutDashboard },
  { key: 'quotes', label: 'Demandes de devis', icon: FileText },
  { key: 'messages', label: 'Messages', icon: Inbox },
  { key: 'clients', label: 'Suivi clients', icon: Users },
  { key: 'reviews', label: 'Avis clients', icon: Star },
  { key: 'specialties', label: 'Spécialités', icon: Stethoscope },
  { key: 'countries', label: 'Pays partenaires', icon: Globe }
]

const QUOTE_COLUMNS = [
  { label: 'Patient', get: (r) => r.name },
  { label: 'Intervention', get: (r) => r.specialty },
  { label: 'Pays', get: (r) => r.country },
  { label: 'Téléphone', get: (r) => r.phone }
]
const REVIEW_COLUMNS = [
  { label: 'Nom', get: (r) => r.name },
  { label: 'Avis', get: (r) => r.text?.slice(0, 80) },
  { label: 'Note', get: (r) => '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) },
  { label: 'Pays', get: (r) => r.country }
]
const MESSAGE_COLUMNS = [
  { label: 'Nom', get: (r) => r.name },
  { label: 'Sujet', get: (r) => r.subject || r.message?.slice(0, 60) },
  { label: 'Email', get: (r) => r.email }
]

export default function AdminApp() {
  const [authed, setAuthed] = useState(Boolean(getToken()))
  const [view, setView] = useState('overview')
  const [quotes, setQuotes] = useState([])
  const [messages, setMessages] = useState([])
  const [reviews, setReviews] = useState([])
  const [reviewFilter, setReviewFilter] = useState('en_attente')
  const [addingReview, setAddingReview] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [quoteFilter, setQuoteFilter] = useState('all')
  const [messageFilter, setMessageFilter] = useState('all')
  const [open, setOpen] = useState(null) // { kind, id }
  const [menu, setMenu] = useState(false)
  const [lastSync, setLastSync] = useState(null)
  const [clientDraft, setClientDraft] = useState(null)
  const clearDraft = useCallback(() => setClientDraft(null), [])

  useEffect(() => {
    document.title = 'Admin — USMA Assistance'
    // Ne pas indexer l'espace admin dans Google
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setAuthed(false)
  }, [])

  const handle = useCallback(
    async (fn) => {
      try {
        setError('')
        return await fn()
      } catch (err) {
        if (err instanceof AuthError) logout()
        else setError(err.message)
      }
    },
    [logout]
  )

  const load = useCallback(
    () =>
      handle(async () => {
        setLoading(true)
        const [q, m, r] = await Promise.all([api('/quotes'), api('/messages'), api('/reviews')])
        setQuotes(q)
        setMessages(m)
        setReviews(r)
        setLastSync(new Date())
      }).finally(() => setLoading(false)),
    [handle]
  )

  // Chargement + actualisation automatique toutes les 60 s
  useEffect(() => {
    if (!authed) return
    load()
    const t = setInterval(load, 60000)
    return () => clearInterval(t)
  }, [authed, load])

  if (!authed) return <Login onSuccess={() => setAuthed(true)} />

  const update = (kind) => (id, patch) =>
    handle(async () => {
      const updated = await api(`/${kind}/${id}`, { method: 'PATCH', body: patch })
      const set = { quotes: setQuotes, messages: setMessages, reviews: setReviews }[kind]
      set((list) => list.map((x) => (x.id === id ? updated : x)))
    })

  const remove = (kind) => (id) =>
    handle(async () => {
      await api(`/${kind}/${id}`, { method: 'DELETE' })
      const set = { quotes: setQuotes, messages: setMessages, reviews: setReviews }[kind]
      set((list) => list.filter((x) => x.id !== id))
      setOpen(null)
    })

  // Ouvrir un message non lu le marque comme lu
  const openMessage = (id) => {
    setOpen({ kind: 'message', id })
    const m = messages.find((x) => x.id === id)
    if (m?.status === 'nouveau') update('messages')(id, { status: 'lu' })
  }
  const openQuote = (id) => setOpen({ kind: 'quote', id })
  const openReview = (id) => setOpen({ kind: 'review', id })

  const goTo = (v, filter) => {
    setView(v)
    if (filter && v === 'quotes') setQuoteFilter(filter)
    setMenu(false)
  }

  const exportQuotes = (rows) =>
    downloadCSV(`devis-usma-${new Date().toISOString().slice(0, 10)}.csv`, rows, [
      { label: 'Date', get: (r) => fmtDate(r.createdAt) },
      { label: 'Nom', get: (r) => r.name },
      { label: 'Email', get: (r) => r.email },
      { label: 'Téléphone', get: (r) => r.phone },
      { label: 'Pays', get: (r) => r.country },
      { label: 'Intervention', get: (r) => r.specialty },
      { label: 'Services', get: (r) => (r.services || []).join(', ') },
      { label: 'Date souhaitée', get: (r) => r.date },
      { label: 'Accompagnants', get: (r) => r.companions },
      { label: 'Détails', get: (r) => r.details },
      { label: 'Statut', get: (r) => QUOTE_STATUSES[r.status]?.label },
      { label: 'Notes', get: (r) => r.notes }
    ])

  const exportMessages = (rows) =>
    downloadCSV(`messages-usma-${new Date().toISOString().slice(0, 10)}.csv`, rows, [
      { label: 'Date', get: (r) => fmtDate(r.createdAt) },
      { label: 'Nom', get: (r) => r.name },
      { label: 'Email', get: (r) => r.email },
      { label: 'Téléphone', get: (r) => r.phone },
      { label: 'Sujet', get: (r) => r.subject },
      { label: 'Message', get: (r) => r.message },
      { label: 'Statut', get: (r) => MESSAGE_STATUSES[r.status]?.label },
      { label: 'Notes', get: (r) => r.notes }
    ])

  const exportReviews = (rows) =>
    downloadCSV(`avis-usma-${new Date().toISOString().slice(0, 10)}.csv`, rows, [
      { label: 'Date', get: (r) => fmtDate(r.createdAt) },
      { label: 'Nom', get: (r) => r.name },
      { label: 'Email', get: (r) => r.email },
      { label: 'Pays', get: (r) => r.country },
      { label: 'Intervention', get: (r) => r.specialty },
      { label: 'Note', get: (r) => r.rating },
      { label: 'Avis', get: (r) => r.text },
      { label: 'Statut', get: (r) => REVIEW_STATUSES[r.status]?.label },
      { label: 'Notes', get: (r) => r.notes }
    ])

  const badges = {
    quotes: quotes.filter((q) => q.status === 'nouveau').length,
    messages: messages.filter((m) => m.status === 'nouveau').length,
    reviews: reviews.filter((r) => r.status === 'en_attente').length
  }
  const current = NAV.find((n) => n.key === view)
  const openItem =
    open && { quote: quotes, message: messages, review: reviews }[open.kind].find((x) => x.id === open.id)

  const sidebar = (
    <nav className="flex h-full flex-col bg-navy-dark px-4 py-6 text-white">
      <a href="/" className="flex items-center gap-3 px-2">
        <img src="/logo-usma.png" alt="" className="h-11 w-11 rounded-full" />
        <div className="leading-tight">
          <p className="font-extrabold">USMA</p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-sky">Admin</p>
        </div>
      </a>
      <ul className="mt-10 space-y-1">
        {NAV.map(({ key, label, icon: Icon }) => (
          <li key={key}>
            <button
              onClick={() => goTo(key)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                view === key ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-left">{label}</span>
              {badges[key] > 0 && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold">{badges[key]}</span>}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-1 border-t border-white/10 pt-4">
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" /> Voir le site
        </a>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:bg-white/5 hover:text-white">
          <LogOut className="h-4 w-4" /> Déconnexion
        </button>
      </div>
    </nav>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">{sidebar}</aside>
      {menu && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-navy-dark/40" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 w-64">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200/70 bg-white/80 px-5 py-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenu(!menu)} className="rounded-lg p-2 text-navy hover:bg-slate-100 lg:hidden" aria-label="Menu">
              {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div>
              <h1 className="text-lg font-extrabold text-navy">{current.label}</h1>
              {lastSync && <p className="text-xs text-slate-400">Mis à jour à {lastSync.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>}
            </div>
          </div>
          <button onClick={load} disabled={loading} className="btn border border-slate-200 !px-4 !py-2 text-slate-600 hover:border-navy hover:text-navy">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            <span className="hidden sm:inline">Actualiser</span>
          </button>
        </header>

        <main className="px-5 py-8 sm:px-8">
          {error && <p className="mb-6 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">{error}</p>}

          {view === 'overview' && badges.reviews > 0 && (
            <button
              onClick={() => { setReviewFilter('en_attente'); goTo('reviews') }}
              className="mb-6 flex w-full items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-left text-sm text-amber-800 transition hover:bg-amber-100"
            >
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="flex-1">
                <strong>{badges.reviews} avis client{badges.reviews > 1 ? 's' : ''}</strong> en attente de validation
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          {view === 'overview' && (
            <Overview quotes={quotes} messages={messages} goTo={goTo} openQuote={openQuote} openMessage={openMessage} />
          )}
          {view === 'quotes' && (
            <RequestList
              items={quotes}
              statuses={QUOTE_STATUSES}
              filter={quoteFilter}
              setFilter={setQuoteFilter}
              onOpen={openQuote}
              columns={QUOTE_COLUMNS}
              searchKeys={['name', 'email', 'phone', 'country', 'specialty', 'details', 'notes']}
              onExport={exportQuotes}
              emptyText="Les demandes envoyées depuis le formulaire de devis apparaîtront ici."
            />
          )}
          {view === 'messages' && (
            <RequestList
              items={messages}
              statuses={MESSAGE_STATUSES}
              filter={messageFilter}
              setFilter={setMessageFilter}
              onOpen={openMessage}
              columns={MESSAGE_COLUMNS}
              searchKeys={['name', 'email', 'phone', 'subject', 'message', 'notes']}
              onExport={exportMessages}
              emptyText="Les messages envoyés depuis le formulaire de contact apparaîtront ici."
            />
          )}
          {view === 'reviews' && (
            <div className="mb-4 flex justify-end">
              <button onClick={() => setAddingReview(true)} className="btn-navy !py-2.5">
                <Plus className="h-4 w-4" /> Ajouter un témoignage
              </button>
            </div>
          )}
          {view === 'reviews' && (
            <RequestList
              items={reviews}
              statuses={REVIEW_STATUSES}
              filter={reviewFilter}
              setFilter={setReviewFilter}
              onOpen={openReview}
              columns={REVIEW_COLUMNS}
              searchKeys={['name', 'email', 'country', 'specialty', 'text', 'notes']}
              onExport={exportReviews}
              emptyText="Les avis laissés par les patients depuis le site apparaîtront ici."
            />
          )}
          {view === 'specialties' && <SpecialtiesAdmin onAuthError={logout} />}
          {view === 'countries' && <CountriesAdmin onAuthError={logout} />}
          {view === 'clients' && <ClientsAdmin onAuthError={logout} draft={clientDraft} clearDraft={clearDraft} />}
        </main>
      </div>

      <AddReview
        open={addingReview}
        onClose={() => setAddingReview(false)}
        onCreate={async (data) => {
          try {
            const created = await api('/reviews', { method: 'POST', body: data })
            setReviews((list) => [created, ...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
            setReviewFilter('all')
          } catch (err) {
            if (err instanceof AuthError) logout()
            throw err
          }
        }}
      />
      {openItem && open.kind === 'review' && (
        <ReviewDetails
          item={openItem}
          onClose={() => setOpen(null)}
          onUpdate={update('reviews')}
          onDelete={remove('reviews')}
        />
      )}
      {openItem && open.kind !== 'review' && (
        <Details
          item={openItem}
          kind={open.kind}
          onClose={() => setOpen(null)}
          onUpdate={update(open.kind === 'quote' ? 'quotes' : 'messages')}
          onDelete={remove(open.kind === 'quote' ? 'quotes' : 'messages')}
          onCreateClient={
            open.kind === 'quote'
              ? (q) => {
                  // Le nom saisi dans le devis est découpé : dernier mot = nom, le reste = prénom
                  const parts = String(q.name || '').trim().split(/\s+/)
                  const nom = parts.length > 1 ? parts.pop() : parts[0] || ''
                  setClientDraft({
                    nom,
                    prenom: parts.join(' '),
                    nationalite: q.country || '',
                    telephone: q.phone || '',
                    email: q.email || '',
                    intervention: q.specialty || '',
                    quoteId: q.id
                  })
                  setOpen(null)
                  goTo('clients')
                }
              : undefined
          }
        />
      )}
    </div>
  )
}
