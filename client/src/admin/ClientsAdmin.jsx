import { useCallback, useEffect, useMemo, useState } from 'react'
import { Search, Download, Plus, Users, Loader2, Save, Trash2, AlertCircle, Phone, Mail } from 'lucide-react'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import { Card, StatusChip, Empty, Drawer } from './ui.jsx'
import { api, AuthError } from './api.js'
import { CLIENT_STATUSES, fmtDate, timeAgo, waLink, downloadCSV } from './constants.js'

const EMPTY = { nom: '', prenom: '', nationalite: '', statut: 'en_cours', suivi: '', telephone: '', email: '', intervention: '' }

// Suivi des clients (patients pris en charge)
export default function ClientsAdmin({ onAuthError, draft, clearDraft }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState(null) // null | { ...client } | { ...EMPTY } (nouveau)

  const run = useCallback(
    async (fn) => {
      try {
        setError('')
        return await fn()
      } catch (err) {
        if (err instanceof AuthError) onAuthError()
        throw err
      }
    },
    [onAuthError]
  )

  useEffect(() => {
    run(async () => setItems(await api('/clients')))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [run])

  // Fiche pré-remplie depuis une demande de devis
  useEffect(() => {
    if (draft) {
      setEditing({ ...EMPTY, ...draft })
      clearDraft()
    }
  }, [draft, clearDraft])

  const counts = useMemo(() => {
    const c = { all: items.length }
    Object.keys(CLIENT_STATUSES).forEach((s) => (c[s] = items.filter((i) => i.statut === s).length))
    return c
  }, [items])

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return items.filter(
      (i) =>
        (filter === 'all' || i.statut === filter) &&
        (!needle ||
          ['nom', 'prenom', 'nationalite', 'suivi', 'telephone', 'email', 'intervention'].some((k) =>
            String(i[k] ?? '').toLowerCase().includes(needle)
          ))
    )
  }, [items, filter, q])

  const save = async (form) => {
    const { id, createdAt, updatedAt, ...body } = form
    if (id) {
      const updated = await run(() => api(`/clients/${id}`, { method: 'PATCH', body }))
      setItems((list) => list.map((x) => (x.id === id ? updated : x)))
    } else {
      const created = await run(() => api('/clients', { method: 'POST', body }))
      setItems((list) => [created, ...list])
    }
    setEditing(null)
  }

  const remove = async (c) => {
    if (!window.confirm(`Supprimer définitivement la fiche de ${c.prenom} ${c.nom} ? Cette action est irréversible.`)) return
    await run(() => api(`/clients/${c.id}`, { method: 'DELETE' })).catch((err) => setError(err.message))
    setItems((list) => list.filter((x) => x.id !== c.id))
    setEditing(null)
  }

  const exportCSV = () =>
    downloadCSV(`suivi-clients-usma-${new Date().toISOString().slice(0, 10)}.csv`, rows, [
      { label: 'Nom', get: (r) => r.nom },
      { label: 'Prénom', get: (r) => r.prenom },
      { label: 'Nationalité', get: (r) => r.nationalite },
      { label: 'Statut', get: (r) => CLIENT_STATUSES[r.statut]?.label },
      { label: 'État de suivi', get: (r) => r.suivi },
      { label: 'Intervention', get: (r) => r.intervention },
      { label: 'Téléphone', get: (r) => r.telephone },
      { label: 'Email', get: (r) => r.email },
      { label: 'Créé le', get: (r) => fmtDate(r.createdAt) },
      { label: 'Mis à jour', get: (r) => fmtDate(r.updatedAt) }
    ])

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button onClick={() => setEditing({ ...EMPTY })} className="btn-navy !py-2.5">
          <Plus className="h-4 w-4" /> Nouveau client
        </button>
      </div>
      {error && <p className="mb-4 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">{error}</p>}

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-1 overflow-x-auto">
            {[['all', 'Tous'], ...Object.entries(CLIENT_STATUSES).map(([k, v]) => [k, v.label])].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === k ? 'bg-navy text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-navy'
                }`}
              >
                {label}
                <span className={`rounded-full px-1.5 text-[10px] ${filter === k ? 'bg-white/20' : 'bg-slate-100'}`}>{counts[k]}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nom, nationalité, suivi…" className="input !py-2 pl-10" />
            </div>
            <button onClick={exportCSV} className="btn border border-slate-200 !px-4 !py-2 text-slate-600 hover:border-navy hover:text-navy" title="Exporter en CSV (Excel)">
              <Download className="h-4 w-4" /> <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-slate-400"><Loader2 className="h-6 w-6 animate-spin" /></div>
        ) : rows.length === 0 ? (
          <Empty
            icon={Users}
            title="Aucun client"
            text={items.length ? 'Essayez un autre filtre ou une autre recherche.' : 'Ajoutez vos clients pour suivre leur prise en charge.'}
          />
        ) : (
          <>
            <table className="hidden w-full text-left text-sm md:table">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3 font-semibold">Client</th>
                  <th className="px-4 py-3 font-semibold">Nationalité</th>
                  <th className="px-4 py-3 font-semibold">État de suivi</th>
                  <th className="px-4 py-3 font-semibold">Statut</th>
                  <th className="px-4 py-3 font-semibold">Mis à jour</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} onClick={() => setEditing(r)} className="cursor-pointer transition hover:bg-sky-soft/50">
                    <td className="px-4 py-3.5 font-semibold text-navy">
                      {r.nom.toUpperCase()} {r.prenom}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{r.nationalite}</td>
                    <td className="max-w-[320px] truncate px-4 py-3.5 text-slate-600">{r.suivi || <span className="text-slate-300">—</span>}</td>
                    <td className="px-4 py-3.5"><StatusChip status={r.statut} map={CLIENT_STATUSES} /></td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-500" title={fmtDate(r.updatedAt)}>{timeAgo(r.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ul className="divide-y divide-slate-100 md:hidden">
              {rows.map((r) => (
                <li key={r.id}>
                  <button onClick={() => setEditing(r)} className="w-full p-4 text-left">
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate font-semibold text-navy">{r.nom.toUpperCase()} {r.prenom}</span>
                      <StatusChip status={r.statut} map={CLIENT_STATUSES} />
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{r.nationalite}</p>
                    {r.suivi && <p className="mt-1 truncate text-sm text-slate-500">{r.suivi}</p>}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>

      {editing && <ClientForm key={editing.id || 'new'} client={editing} onClose={() => setEditing(null)} onSave={save} onDelete={remove} />}
    </>
  )
}

function ClientForm({ client, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(client)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const isNew = !client.id

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave(form)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={isNew ? 'Nouveau client' : `${client.prenom} ${client.nom}`}
      footer={
        <div className="flex items-center justify-between gap-3">
          {!isNew ? (
            <button onClick={() => onDelete(client)} className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-accent">
              <Trash2 className="h-4 w-4" /> Supprimer
            </button>
          ) : <span />}
          <button form="client-form" type="submit" disabled={saving} className="btn-navy !py-2.5 disabled:opacity-60">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isNew ? <Plus className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {isNew ? 'Créer la fiche' : 'Enregistrer'}
          </button>
        </div>
      }
    >
      <form id="client-form" onSubmit={submit} className="space-y-5">
        {!isNew && (client.telephone || client.email) && (
          <div className="flex flex-wrap gap-2">
            {client.telephone && (
              <a href={waLink(client.telephone, `Bonjour ${client.prenom}, ici USMA Assistance.`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-xl bg-whatsapp/10 px-3 py-2 text-xs font-semibold text-[#128C7E] hover:bg-whatsapp/20">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            )}
            {client.telephone && (
              <a href={`tel:${client.telephone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-navy hover:bg-slate-200">
                <Phone className="h-4 w-4" /> Appeler
              </a>
            )}
            {client.email && (
              <a href={`mailto:${client.email}`} className="flex items-center gap-1.5 rounded-xl bg-sky-soft px-3 py-2 text-xs font-semibold text-brand hover:bg-sky/50">
                <Mail className="h-4 w-4" /> Email
              </a>
            )}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Nom *</span>
            <input name="nom" value={form.nom} onChange={set} required maxLength={80} className="input" autoFocus={isNew} />
          </label>
          <label className="block">
            <span className="label">Prénom *</span>
            <input name="prenom" value={form.prenom} onChange={set} required maxLength={80} className="input" />
          </label>
        </div>
        <label className="block">
          <span className="label">Nationalité *</span>
          <input name="nationalite" value={form.nationalite} onChange={set} required maxLength={80} placeholder="Ex. Française, Libyenne…" className="input" />
        </label>

        <div>
          <p className="label">Statut</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(CLIENT_STATUSES).map(([k, s]) => (
              <button
                type="button"
                key={k}
                onClick={() => setForm((f) => ({ ...f, statut: k }))}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  form.statut === k ? `${s.chip} border-transparent ring-2 ring-current ring-offset-1` : 'border-slate-200 text-slate-500 hover:border-navy hover:text-navy'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} /> {s.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="label">État de suivi</span>
          <textarea
            name="suivi"
            value={form.suivi}
            onChange={set}
            rows={6}
            maxLength={5000}
            placeholder="Ex. Devis accepté, arrivée le 12/01, consultation le 13/01 à 10 h, opération prévue le 14/01…"
            className="input resize-y"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Téléphone / WhatsApp</span>
            <input name="telephone" value={form.telephone || ''} onChange={set} maxLength={40} className="input" />
          </label>
          <label className="block">
            <span className="label">Email</span>
            <input name="email" type="email" value={form.email || ''} onChange={set} maxLength={160} className="input" />
          </label>
        </div>
        <label className="block">
          <span className="label">Intervention</span>
          <input name="intervention" value={form.intervention || ''} onChange={set} maxLength={120} className="input" />
        </label>

        {!isNew && (
          <p className="text-xs text-slate-400">
            Créé le {fmtDate(client.createdAt)} · Mis à jour le {fmtDate(client.updatedAt)}
          </p>
        )}
        {error && (
          <p className="flex items-center gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </p>
        )}
      </form>
    </Drawer>
  )
}
