import { useEffect, useState } from 'react'
import { Check, X, Trash2, Mail, Save, Loader2, Star } from 'lucide-react'
import { Drawer, Field, StatusChip } from './ui.jsx'
import { REVIEW_STATUSES, fmtDate } from './constants.js'

export default function ReviewDetails({ item, onClose, onUpdate, onDelete }) {
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => setNotes(item?.notes || ''), [item?.id])
  if (!item) return null

  const remove = async () => {
    if (window.confirm(`Supprimer définitivement l'avis de ${item.name} ? Cette action est irréversible.`)) {
      await onDelete(item.id)
    }
  }

  const saveNotes = async () => {
    setSaving(true)
    await onUpdate(item.id, { notes })
    setSaving(false)
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title="Avis client"
      footer={
        <div className="flex items-center justify-between gap-3">
          <button onClick={remove} className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-accent">
            <Trash2 className="h-4 w-4" /> Supprimer
          </button>
          <div className="flex gap-2">
            {item.status !== 'refuse' && (
              <button onClick={() => onUpdate(item.id, { status: 'refuse' })} className="btn border border-slate-200 !px-4 !py-2.5 text-slate-600 hover:border-accent hover:text-accent">
                <X className="h-4 w-4" /> {item.status === 'approuve' ? 'Retirer du site' : 'Refuser'}
              </button>
            )}
            {item.status !== 'approuve' && (
              <button onClick={() => onUpdate(item.id, { status: 'approuve' })} className="btn !px-4 !py-2.5 bg-emerald-600 text-white hover:bg-emerald-700">
                <Check className="h-4 w-4" /> Publier
              </button>
            )}
          </div>
        </div>
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-extrabold text-navy">{item.name}</p>
          <p className="mt-1 text-sm text-slate-500">Reçu le {fmtDate(item.createdAt)}</p>
        </div>
        <StatusChip status={item.status} map={REVIEW_STATUSES} />
      </div>

      <div className="mt-6 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className={`h-6 w-6 ${i <= item.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-200'}`} />
        ))}
        <span className="ml-2 text-sm font-semibold text-navy">{item.rating}/5</span>
      </div>

      <p className="mt-5 whitespace-pre-wrap rounded-2xl border border-slate-200/70 p-5 text-[15px] leading-relaxed text-slate-700">
        {item.text}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 rounded-2xl bg-slate-50 p-5">
        <Field label="Pays">{item.country}</Field>
        <Field label="Intervention">{item.specialty}</Field>
        <div className="col-span-2">
          <Field label="Email (non publié)">
            {item.email && (
              <a href={`mailto:${item.email}`} className="inline-flex items-center gap-1.5 break-all text-brand hover:underline">
                <Mail className="h-3.5 w-3.5" /> {item.email}
              </a>
            )}
          </Field>
        </div>
      </div>

      <p className="mt-6 rounded-xl bg-sky-soft px-4 py-3 text-xs leading-relaxed text-navy">
        Seuls le nom affiché, le pays, l'intervention, la note et le texte apparaissent sur le site.
        Vérifiez que l'avis ne contient pas d'informations médicales trop personnelles avant de le publier.
      </p>

      <p className="label mt-6">Notes internes</p>
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="input resize-none" placeholder="Ex. : patient confirmé, séjour de mars 2026" />
      <button onClick={saveNotes} disabled={saving || notes === (item.notes || '')} className="btn-navy mt-3 !py-2.5 disabled:opacity-40">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Enregistrer la note
      </button>
    </Drawer>
  )
}
