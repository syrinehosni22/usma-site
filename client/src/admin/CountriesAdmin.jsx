import { useCallback, useEffect, useRef, useState } from 'react'
import { Plus, ArrowUp, ArrowDown, Eye, EyeOff, Trash2, ImagePlus, ImageOff, Loader2, Globe, Check, ExternalLink } from 'lucide-react'
import { Card, Empty } from './ui.jsx'
import { api, apiUpload, AuthError } from './api.js'

// Pays partenaires de la section « Réseau international » (ordre d'affichage sur le site)
export default function CountriesAdmin({ onAuthError }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(null) // id en cours (photo)
  const [newName, setNewName] = useState('')

  const handle = useCallback(
    async (fn) => {
      try {
        setError('')
        return await fn()
      } catch (err) {
        if (err instanceof AuthError) onAuthError()
        else setError(err.message)
      }
    },
    [onAuthError]
  )

  useEffect(() => {
    handle(async () => setItems(await api('/pays'))).finally(() => setLoading(false))
  }, [handle])

  const patch = (id, body) =>
    handle(async () => {
      const updated = await api(`/pays/${id}`, { method: 'PATCH', body })
      setItems((list) => list.map((x) => (x.id === id ? updated : x)))
    })

  const move = (index, dir) => {
    const next = [...items]
    const j = index + dir
    if (j < 0 || j >= next.length) return
    ;[next[index], next[j]] = [next[j], next[index]]
    setItems(next) // affichage immédiat
    handle(async () => setItems(await api('/pays/reorder', { method: 'POST', body: { ids: next.map((x) => x.id) } })))
  }

  const add = (e) => {
    e.preventDefault()
    const name = newName.trim()
    if (!name) return
    handle(async () => {
      const created = await api('/pays', {
        method: 'POST',
        body: { name, desc: 'Coopération médicale internationale', visible: true }
      })
      setItems((list) => [...list, created])
      setNewName('')
    })
  }

  const remove = (c) => {
    if (!window.confirm(`Supprimer « ${c.name} » de la section Réseau international ?`)) return
    handle(async () => {
      await api(`/pays/${c.id}`, { method: 'DELETE' })
      setItems((list) => list.filter((x) => x.id !== c.id))
    })
  }

  const upload = (c, file) => {
    if (!file) return
    setBusy(c.id)
    handle(async () => {
      const updated = await apiUpload(`/pays/${c.id}/image`, file)
      setItems((list) => list.map((x) => (x.id === c.id ? updated : x)))
    }).finally(() => setBusy(null))
  }

  const removeImage = (c) =>
    handle(async () => {
      const updated = await api(`/pays/${c.id}/image`, { method: 'DELETE' })
      setItems((list) => list.map((x) => (x.id === c.id ? updated : x)))
    })

  const visibleCount = items.filter((c) => c.visible !== false).length

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Ordre d'affichage dans la section <strong className="text-navy">« Réseau international »</strong> du site
          · {visibleCount} pays visible{visibleCount > 1 ? 's' : ''}
        </p>
        <a href="/#partenariats" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
          Voir sur le site <ExternalLink className="h-4 w-4" />
        </a>
      </div>
      {error && <p className="mb-4 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">{error}</p>}

      <Card className="overflow-hidden">
        <form onSubmit={add} className="flex gap-2 border-b border-slate-100 p-4">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Ajouter un pays (ex. Sénégal)"
            maxLength={60}
            className="input !py-2"
          />
          <button type="submit" disabled={!newName.trim()} className="btn-navy shrink-0 !py-2 disabled:opacity-40">
            <Plus className="h-4 w-4" /> Ajouter
          </button>
        </form>

        {loading ? (
          <div className="flex justify-center py-20 text-slate-400"><Loader2 className="h-6 w-6 animate-spin" /></div>
        ) : items.length === 0 ? (
          <Empty icon={Globe} title="Aucun pays" text="Ajoutez les pays partenaires à afficher sur le site." />
        ) : (
          <ul className="divide-y divide-slate-100">
            {items.map((c, i) => (
              <CountryRow
                key={c.id}
                c={c}
                index={i}
                last={i === items.length - 1}
                busy={busy === c.id}
                onMove={move}
                onPatch={patch}
                onUpload={upload}
                onRemoveImage={removeImage}
                onRemove={remove}
              />
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}

function CountryRow({ c, index, last, busy, onMove, onPatch, onUpload, onRemoveImage, onRemove }) {
  const [name, setName] = useState(c.name)
  const [desc, setDesc] = useState(c.desc || '')
  const [saved, setSaved] = useState(false)
  const fileRef = useRef(null)
  const hidden = c.visible === false
  const dirty = name.trim() !== c.name || desc.trim() !== (c.desc || '')

  useEffect(() => {
    setName(c.name)
    setDesc(c.desc || '')
  }, [c.name, c.desc])

  const save = async () => {
    if (!name.trim()) return
    await onPatch(c.id, { name, desc })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <li className={`flex flex-col gap-4 p-4 sm:flex-row sm:items-center ${hidden ? 'bg-slate-50/70' : ''}`}>
      <div className="flex items-center gap-3">
        <span className="w-6 text-center text-sm font-bold text-slate-300">{index + 1}</span>
        <div className="flex flex-col">
          <button onClick={() => onMove(index, -1)} disabled={index === 0} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy disabled:opacity-20" aria-label="Monter">
            <ArrowUp className="h-4 w-4" />
          </button>
          <button onClick={() => onMove(index, 1)} disabled={last} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy disabled:opacity-20" aria-label="Descendre">
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          title="Changer la photo"
          className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl ${hidden ? 'opacity-50' : ''}`}
        >
          {c.image ? (
            <img src={c.image} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy to-navy-950 text-white/60">
              <ImagePlus className="h-5 w-5" />
            </span>
          )}
          {busy && (
            <span className="absolute inset-0 flex items-center justify-center bg-navy-dark/50 text-white">
              <Loader2 className="h-5 w-5 animate-spin" />
            </span>
          )}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="hidden"
          onChange={(e) => { onUpload(c, e.target.files?.[0]); e.target.value = '' }}
        />
      </div>

      <div className="grid flex-1 gap-2 sm:grid-cols-[180px,1fr]">
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="input !py-2 font-semibold" aria-label="Nom du pays" />
        <input value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={160} placeholder="Description courte" className="input !py-2" aria-label="Description" />
      </div>

      <div className="flex items-center gap-1 self-end sm:self-auto">
        {(dirty || saved) && (
          <button onClick={save} disabled={!name.trim() || saved} className="btn-navy !px-3 !py-2 text-xs disabled:opacity-60">
            {saved ? <><Check className="h-4 w-4" /> Enregistré</> : 'Enregistrer'}
          </button>
        )}
        {c.image && (
          <button onClick={() => onRemoveImage(c)} title="Retirer la photo" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-navy">
            <ImageOff className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => onPatch(c.id, { visible: hidden })}
          title={hidden ? 'Afficher sur le site' : 'Masquer du site'}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-navy"
        >
          {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        <button onClick={() => onRemove(c)} title="Supprimer" className="rounded-lg p-2 text-slate-400 hover:bg-accent-soft hover:text-accent">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  )
}
