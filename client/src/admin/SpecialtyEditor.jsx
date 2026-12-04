import { useEffect, useRef, useState } from 'react'
import { ImagePlus, Trash2, Loader2, Plus, X, Save, AlertCircle, Eye, EyeOff, Star, ArrowUp, ArrowDown, Upload } from 'lucide-react'
import { Drawer } from './ui.jsx'
import { CATEGORIES } from '../lib/specialties.js'
import { specialtyIcon } from '../lib/specialtyIcons.js'

const ICON_NAMES = [
  'Baby', 'Smile', 'SmilePlus', 'Bone', 'HeartPulse', 'Droplet', 'Activity', 'Venus', 'Brain', 'Eye', 'Ear',
  'ShieldPlus', 'FlaskConical', 'Heart', 'Stethoscope', 'Dna', 'Wind', 'Accessibility', 'Bandage',
  'Syringe', 'Wand2', 'Scissors', 'Leaf', 'TestTube', 'ScanLine', 'Microscope', 'Sparkles'
]

const EMPTY = {
  name: '',
  category: CATEGORIES[0],
  icon: 'Stethoscope',
  tagline: '',
  description: '',
  procedures: [],
  highlight: false,
  visible: true
}

// Création / modification d'une spécialité (photo, textes, interventions)
export default function SpecialtyEditor({ item, onClose, onSave, onUpload, onRemoveImage }) {
  const isNew = !item?.id
  const [form, setForm] = useState(EMPTY)
  const [newProc, setNewProc] = useState('')
  const [file, setFile] = useState(null) // photo choisie, pas encore envoyée
  const [preview, setPreview] = useState(null)
  const [dragging, setDragging] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    setForm(item?.id ? { ...EMPTY, ...item, procedures: item.procedures || [] } : EMPTY)
    setFile(null)
    setPreview(null)
    setError('')
  }, [item?.id])

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const pickFile = (f) => {
    if (!f) return
    if (!/^image\/(jpeg|png|webp|avif)$/.test(f.type)) return setError('Format accepté : JPG, PNG, WebP ou AVIF.')
    if (f.size > 10 * 1024 * 1024) return setError('Image trop lourde (10 Mo maximum).')
    setError('')
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  const addProc = () => {
    const v = newProc.trim()
    if (!v) return
    set('procedures', [...form.procedures, v])
    setNewProc('')
  }
  const moveProc = (i, d) => {
    const list = [...form.procedures]
    const j = i + d
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j], list[i]]
    set('procedures', list)
  }

  const submit = async (e) => {
    e?.preventDefault()
    if (!form.name.trim()) return setError('Le nom est obligatoire.')
    setSaving(true)
    setError('')
    try {
      const payload = {
        name: form.name,
        category: form.category,
        icon: form.icon,
        tagline: form.tagline,
        description: form.description,
        procedures: form.procedures,
        highlight: form.highlight,
        visible: form.visible
      }
      const saved = await onSave(item?.id, payload)
      if (file) await onUpload(saved.id, file)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const currentImage = preview || form.image
  const Icon = specialtyIcon(form.icon)

  return (
    <Drawer
      open
      wide
      onClose={onClose}
      title={isNew ? 'Nouvelle spécialité' : 'Modifier la spécialité'}
      footer={
        <div className="flex items-center justify-between gap-3">
          {!isNew ? (
            <a href={`/specialites/${item.slug}`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand hover:underline">
              Voir la page ↗
            </a>
          ) : <span />}
          <button onClick={submit} disabled={saving} className="btn-navy !py-3 disabled:opacity-60">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {isNew ? 'Créer la spécialité' : 'Enregistrer'}
          </button>
        </div>
      }
    >
      <form onSubmit={submit} className="space-y-6">
        {/* Photo */}
        <div>
          <p className="label">Photo</p>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); pickFile(e.dataTransfer.files?.[0]) }}
            className={`relative aspect-[3/2] overflow-hidden rounded-2xl border-2 border-dashed transition ${
              dragging ? 'border-brand bg-sky-soft' : currentImage ? 'border-transparent' : 'border-slate-200 bg-slate-50'
            }`}
          >
            {currentImage ? (
              <>
                <img src={currentImage} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-end gap-2 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <button type="button" onClick={() => inputRef.current?.click()} className="btn bg-white !px-4 !py-2 text-navy">
                    <ImagePlus className="h-4 w-4" /> Changer
                  </button>
                  {file ? (
                    <button type="button" onClick={() => { setFile(null); setPreview(null) }} className="btn bg-white/90 !px-4 !py-2 text-slate-600">
                      <X className="h-4 w-4" /> Annuler
                    </button>
                  ) : (
                    !isNew && form.image && (
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm('Retirer la photo de cette spécialité ?')) return
                          try {
                            const updated = await onRemoveImage(item.id)
                            setForm((f) => ({ ...f, image: updated.image, thumb: updated.thumb }))
                          } catch (err) {
                            setError(err.message)
                          }
                        }}
                        className="btn bg-white/90 !px-4 !py-2 text-accent"
                      >
                        <Trash2 className="h-4 w-4" /> Retirer
                      </button>
                    )
                  )}
                </div>
                {file && (
                  <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-navy">
                    Nouvelle photo — cliquez sur Enregistrer
                  </span>
                )}
              </>
            ) : (
              <button type="button" onClick={() => inputRef.current?.click()} className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
                  <Upload className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold text-navy">Cliquez ou glissez une photo ici</span>
                <span className="text-xs text-slate-400">JPG, PNG, WebP ou AVIF · 10 Mo max · paysage, 1600 px de large minimum</span>
              </button>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = '' }}
          />
          <p className="mt-2 text-xs text-slate-400">
            La photo est automatiquement recadrée en paysage et optimisée (grande image + vignette). Pour une image nette, utilisez une photo d'au moins 1600 px de large.
          </p>
        </div>

        {/* Nom + catégorie */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sp-name" className="label">Nom *</label>
            <input id="sp-name" value={form.name} onChange={(e) => set('name', e.target.value)} maxLength={80} required className="input" placeholder="Ex. Médecine du sport" />
            {!isNew && <p className="mt-1 text-[11px] text-slate-400">Adresse : /specialites/{item.slug}</p>}
          </div>
          <div>
            <label htmlFor="sp-cat" className="label">Catégorie *</label>
            <select id="sp-cat" value={form.category} onChange={(e) => set('category', e.target.value)} className="input">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sp-tag" className="label">Accroche (une phrase)</label>
          <input id="sp-tag" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} maxLength={160} className="input" placeholder="Ex. Retrouver mobilité et performance." />
        </div>

        <div>
          <label htmlFor="sp-desc" className="label">Description</label>
          <textarea id="sp-desc" value={form.description} onChange={(e) => set('description', e.target.value)} rows={6} maxLength={3000} className="input resize-y" />
          <p className="mt-1 text-right text-[11px] text-slate-400">{form.description.length}/3000</p>
        </div>

        {/* Interventions */}
        <div>
          <p className="label">Interventions et soins courants</p>
          {form.procedures.length > 0 && (
            <ul className="mb-3 space-y-2">
              {form.procedures.map((p, i) => (
                <li key={`${p}-${i}`} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pl-4 pr-1.5 text-sm text-navy">
                  <span className="flex-1">{p}</span>
                  <button type="button" onClick={() => moveProc(i, -1)} disabled={i === 0} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Monter">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => moveProc(i, 1)} disabled={i === form.procedures.length - 1} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Descendre">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => set('procedures', form.procedures.filter((_, j) => j !== i))} className="rounded-lg p-1.5 text-slate-400 hover:bg-accent-soft hover:text-accent" aria-label="Supprimer">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-2">
            <input
              value={newProc}
              onChange={(e) => setNewProc(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addProc() } }}
              maxLength={120}
              className="input"
              placeholder="Ajouter une intervention puis Entrée"
            />
            <button type="button" onClick={addProc} className="btn border border-slate-200 !px-4 text-navy hover:border-navy">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Icône */}
        <div>
          <p className="label">Icône</p>
          <div className="grid grid-cols-9 gap-1.5">
            {ICON_NAMES.map((n) => {
              const I = specialtyIcon(n)
              return (
                <button
                  type="button"
                  key={n}
                  onClick={() => set('icon', n)}
                  title={n}
                  className={`flex aspect-square items-center justify-center rounded-xl transition ${
                    form.icon === n ? 'bg-navy text-white' : 'bg-slate-50 text-slate-500 hover:bg-sky-soft hover:text-brand'
                  }`}
                >
                  <I className="h-5 w-5" />
                </button>
              )
            })}
          </div>
        </div>

        {/* Options */}
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => set('visible', !form.visible)}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${form.visible ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}
          >
            {form.visible ? <Eye className="h-5 w-5 text-emerald-600" /> : <EyeOff className="h-5 w-5 text-slate-400" />}
            <span>
              <span className="block text-sm font-semibold text-navy">{form.visible ? 'Visible sur le site' : 'Masquée'}</span>
              <span className="text-xs text-slate-500">{form.visible ? 'Affichée aux visiteurs' : 'Invisible pour les visiteurs'}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => set('highlight', !form.highlight)}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${form.highlight ? 'border-accent/30 bg-accent-soft' : 'border-slate-200 bg-slate-50'}`}
          >
            <Star className={`h-5 w-5 ${form.highlight ? 'fill-accent text-accent' : 'text-slate-400'}`} />
            <span>
              <span className="block text-sm font-semibold text-navy">Mise en avant</span>
              <span className="text-xs text-slate-500">Badge « Très demandé »</span>
            </span>
          </button>
        </div>

        {/* Aperçu de la carte */}
        <div>
          <p className="label">Aperçu de la carte</p>
          <div className="w-64 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100">
            <div className="relative aspect-[3/2] bg-gradient-to-br from-sky-soft to-sky">
              {currentImage && <img src={currentImage} alt="" className="h-full w-full object-cover" />}
              <span className={`absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg ${form.highlight ? 'bg-accent text-white' : 'bg-white/90 text-brand'}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div className="p-4">
              <p className="font-bold text-navy">{form.name || 'Nom de la spécialité'}</p>
              <p className="mt-1 text-xs text-slate-500">{form.tagline || 'Accroche…'}</p>
            </div>
          </div>
        </div>

        {error && (
          <p className="flex items-center gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </p>
        )}
      </form>
    </Drawer>
  )
}
