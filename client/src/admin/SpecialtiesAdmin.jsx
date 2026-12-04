import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Pencil, Trash2, Eye, EyeOff, ArrowUp, ArrowDown, ExternalLink, Star, ImageOff, Loader2 } from 'lucide-react'
import { Card, Empty } from './ui.jsx'
import SpecialtyEditor from './SpecialtyEditor.jsx'
import { api, apiUpload, AuthError } from './api.js'
import { CATEGORIES } from '../lib/specialties.js'
import { specialtyIcon } from '../lib/specialtyIcons.js'

export default function SpecialtiesAdmin({ onAuthError }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [editing, setEditing] = useState(null) // null | {} (nouvelle) | item

  const handle = async (fn) => {
    try {
      setError('')
      return await fn()
    } catch (err) {
      if (err instanceof AuthError) onAuthError()
      else setError(err.message)
      throw err
    }
  }

  useEffect(() => {
    handle(async () => setItems(await api('/specialites')))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const replace = (updated) => setItems((list) => list.map((x) => (x.id === updated.id ? updated : x)))

  const save = (id, payload) =>
    handle(async () => {
      const saved = id
        ? await api(`/specialites/${id}`, { method: 'PATCH', body: payload })
        : await api('/specialites', { method: 'POST', body: payload })
      setItems((list) => (id ? list.map((x) => (x.id === id ? saved : x)) : [...list, saved]))
      return saved
    })

  const upload = (id, file) =>
    handle(async () => {
      const updated = await apiUpload(`/specialites/${id}/image`, file)
      replace(updated)
      return updated
    })

  const removeImage = (id) =>
    handle(async () => {
      const updated = await api(`/specialites/${id}/image`, { method: 'DELETE' })
      replace(updated)
      return updated
    })

  const toggle = (item, key) => save(item.id, { [key]: !item[key] }).catch(() => {})

  const remove = (item) => {
    if (!window.confirm(`Supprimer définitivement « ${item.name} » ?\n\nSa page et sa photo seront supprimées. Les avis déjà reçus sont conservés.`)) return
    handle(async () => {
      await api(`/specialites/${item.id}`, { method: 'DELETE' })
      setItems((list) => list.filter((x) => x.id !== item.id))
    }).catch(() => {})
  }

  // Déplace une spécialité d'un cran dans sa catégorie (l'ordre est global)
  const move = (item, dir) => {
    const ordered = [...items].sort((a, b) => a.order - b.order)
    const sameCat = ordered.filter((x) => x.category === item.category)
    const idx = sameCat.findIndex((x) => x.id === item.id)
    const swap = sameCat[idx + dir]
    if (!swap) return
    const ids = ordered.map((x) => x.id)
    const a = ids.indexOf(item.id)
    const b = ids.indexOf(swap.id)
    ;[ids[a], ids[b]] = [ids[b], ids[a]]
    handle(async () => setItems(await api('/specialites/reorder', { method: 'POST', body: { ids } }))).catch(() => {})
  }

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return [...items]
      .sort((a, b) => a.order - b.order)
      .filter((s) => (cat === 'all' || s.category === cat) && (!needle || `${s.name} ${s.tagline}`.toLowerCase().includes(needle)))
  }, [items, q, cat])

  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, items.filter((s) => s.category === c).length]))

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-1 overflow-x-auto">
          {[['all', `Toutes (${items.length})`], ...CATEGORIES.map((c) => [c, `${c} (${counts[c]})`])].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setCat(k)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${cat === k ? 'bg-navy text-white' : 'text-slate-500 hover:bg-white hover:text-navy'}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 lg:w-64">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher…" className="input !py-2 pl-10" />
          </div>
          <button onClick={() => setEditing({})} className="btn-navy shrink-0 !py-2.5">
            <Plus className="h-4 w-4" /> Nouvelle spécialité
          </button>
        </div>
      </div>

      {error && <p className="rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">{error}</p>}

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-slate-400"><Loader2 className="h-5 w-5 animate-spin" /> Chargement…</div>
        ) : rows.length === 0 ? (
          <Empty icon={Search} title="Aucune spécialité" text="Modifiez la recherche ou créez une nouvelle spécialité." />
        ) : (
          <ul className="divide-y divide-slate-100">
            {rows.map((s) => {
              const Icon = specialtyIcon(s.icon)
              const sameCat = rows.filter((x) => x.category === s.category)
              const pos = sameCat.findIndex((x) => x.id === s.id)
              return (
                <li key={s.id} className={`flex items-center gap-4 p-3 sm:p-4 ${s.visible === false ? 'bg-slate-50/80' : ''}`}>
                  <div className="flex flex-col">
                    <button onClick={() => move(s, -1)} disabled={pos === 0 || q} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy disabled:opacity-20" aria-label="Monter">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button onClick={() => move(s, 1)} disabled={pos === sameCat.length - 1 || q} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy disabled:opacity-20" aria-label="Descendre">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>

                  <button onClick={() => setEditing(s)} className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-sky-soft to-sky sm:h-[72px] sm:w-28">
                    {s.thumb || s.image ? (
                      <img src={s.thumb || s.image} alt="" loading="lazy" className={`h-full w-full object-cover ${s.visible === false ? 'opacity-50 grayscale' : ''}`} />
                    ) : (
                      <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-[10px] font-medium text-brand/70">
                        <ImageOff className="h-5 w-5" /> Sans photo
                      </span>
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0 text-brand" />
                      <button onClick={() => setEditing(s)} className="truncate text-left font-semibold text-navy hover:underline">{s.name}</button>
                      {s.highlight && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase text-accent">Très demandé</span>}
                      {s.visible === false && <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">Masquée</span>}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-slate-500">{s.tagline || <span className="italic text-slate-300">Pas d'accroche</span>}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{s.category} · {(s.procedures || []).length} intervention(s)</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <button onClick={() => toggle(s, 'visible')} title={s.visible === false ? 'Afficher sur le site' : 'Masquer du site'} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-navy">
                      {s.visible === false ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button onClick={() => toggle(s, 'highlight')} title="Mise en avant" className="hidden rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-accent sm:block">
                      <Star className={`h-4 w-4 ${s.highlight ? 'fill-accent text-accent' : ''}`} />
                    </button>
                    <a href={`/specialites/${s.slug}`} target="_blank" rel="noopener noreferrer" title="Voir la page" className="hidden rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-navy sm:block">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button onClick={() => setEditing(s)} title="Modifier" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-navy">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => remove(s)} title="Supprimer" className="rounded-lg p-2 text-slate-400 hover:bg-accent-soft hover:text-accent">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      {editing && (
        <SpecialtyEditor
          item={editing.id ? items.find((x) => x.id === editing.id) || editing : editing}
          onClose={() => setEditing(null)}
          onSave={save}
          onUpload={upload}
          onRemoveImage={removeImage}
        />
      )}
    </div>
  )
}
