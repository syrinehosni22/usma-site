import { useEffect, useState } from 'react'
import { Mail, Phone, Trash2, Save, Loader2, Check, UserPlus } from 'lucide-react'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import { Drawer, Field } from './ui.jsx'
import { QUOTE_STATUSES, MESSAGE_STATUSES, fmtDate, waLink } from './constants.js'

// Panneau de détail commun (devis ou message)
export default function Details({ item, kind, onClose, onUpdate, onDelete, onCreateClient }) {
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const statuses = kind === 'quote' ? QUOTE_STATUSES : MESSAGE_STATUSES

  useEffect(() => {
    setNotes(item?.notes || '')
    setSaved(false)
  }, [item?.id])

  if (!item) return null

  const saveNotes = async () => {
    setSaving(true)
    await onUpdate(item.id, { notes })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  const remove = async () => {
    if (window.confirm(`Supprimer définitivement la demande de ${item.name} ? Cette action est irréversible.`)) {
      await onDelete(item.id)
    }
  }

  const greeting =
    kind === 'quote'
      ? `Bonjour ${item.name}, ici USMA Assistance. Nous avons bien reçu votre demande de devis (${item.specialty}).`
      : `Bonjour ${item.name}, ici USMA Assistance. Nous avons bien reçu votre message.`

  return (
    <Drawer
      open
      onClose={onClose}
      title={kind === 'quote' ? 'Demande de devis' : 'Message'}
      footer={
        <button onClick={remove} className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-accent">
          <Trash2 className="h-4 w-4" /> Supprimer
        </button>
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-extrabold text-navy">{item.name}</p>
          <p className="mt-1 text-sm text-slate-500">Reçu le {fmtDate(item.createdAt)}</p>
        </div>
        {onCreateClient && (
          <button onClick={() => onCreateClient(item)} className="btn shrink-0 border border-slate-200 !px-3 !py-2 text-xs text-slate-600 hover:border-navy hover:text-navy" title="Créer une fiche de suivi pour ce patient">
            <UserPlus className="h-4 w-4" /> Fiche client
          </button>
        )}
      </div>

      {/* Actions rapides */}
      <div className="mt-5 grid grid-cols-3 gap-2">
        {item.phone ? (
          <a href={waLink(item.phone, greeting)} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 rounded-xl bg-whatsapp/10 px-3 py-3 text-xs font-semibold text-[#128C7E] hover:bg-whatsapp/20">
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp
          </a>
        ) : <span className="rounded-xl bg-slate-50" />}
        <a href={`mailto:${item.email}?subject=${encodeURIComponent('USMA Assistance — votre demande')}`} className="flex flex-col items-center gap-1.5 rounded-xl bg-sky-soft px-3 py-3 text-xs font-semibold text-brand hover:bg-sky/50">
          <Mail className="h-5 w-5" /> Email
        </a>
        {item.phone ? (
          <a href={`tel:${item.phone.replace(/[^\d+]/g, '')}`} className="flex flex-col items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-3 text-xs font-semibold text-navy hover:bg-slate-200">
            <Phone className="h-5 w-5" /> Appeler
          </a>
        ) : <span className="rounded-xl bg-slate-50" />}
      </div>

      {/* Statut */}
      <p className="label mt-7">Statut</p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(statuses).map(([k, s]) => (
          <button
            key={k}
            onClick={() => onUpdate(item.id, { status: k })}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              item.status === k ? `${s.chip} border-transparent ring-2 ring-offset-1 ring-current` : 'border-slate-200 text-slate-500 hover:border-navy hover:text-navy'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} /> {s.label}
          </button>
        ))}
      </div>

      {/* Informations */}
      <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 rounded-2xl bg-slate-50 p-5">
        <Field label="Email"><span className="break-all">{item.email}</span></Field>
        <Field label="Téléphone">{item.phone}</Field>
        {kind === 'quote' ? (
          <>
            <div className="col-span-2"><Field label="Intervention">{item.specialty}</Field></div>
            <Field label="Pays">{item.country}</Field>
            <Field label="Date souhaitée">{item.date && new Date(item.date).toLocaleDateString('fr-FR')}</Field>
            <Field label="Accompagnant(s)">{item.companions}</Field>
            <div className="col-span-2">
              <Field label="Services complémentaires">
                {item.services?.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {item.services.map((s) => <span key={s} className="rounded-full bg-white px-2.5 py-1 text-xs ring-1 ring-slate-200">{s}</span>)}
                  </div>
                ) : null}
              </Field>
            </div>
          </>
        ) : (
          <div className="col-span-2"><Field label="Sujet">{item.subject}</Field></div>
        )}
      </div>

      <p className="label mt-7">{kind === 'quote' ? 'Description du besoin' : 'Message'}</p>
      <p className="whitespace-pre-wrap rounded-2xl border border-slate-200/70 p-4 text-sm leading-relaxed text-slate-700">
        {(kind === 'quote' ? item.details : item.message) || <span className="text-slate-300">Aucun détail</span>}
      </p>

      {/* Notes internes */}
      <p className="label mt-7">Notes internes</p>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={4}
        placeholder="Ex. : rappelé le 05/12, attend le devis de la clinique…"
        className="input resize-none"
      />
      <button onClick={saveNotes} disabled={saving || notes === (item.notes || '')} className="btn-navy mt-3 !py-2.5 disabled:opacity-40">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
        {saved ? 'Enregistré' : 'Enregistrer la note'}
      </button>
    </Drawer>
  )
}
