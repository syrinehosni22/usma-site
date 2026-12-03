import { useMemo } from 'react'
import { FileText, Inbox, Sparkles, TrendingUp, CheckCircle2, ArrowRight, Globe, Stethoscope } from 'lucide-react'
import { Card, StatusChip, Empty } from './ui.jsx'
import { QUOTE_STATUSES, timeAgo } from './constants.js'

const DAY = 24 * 60 * 60 * 1000
const dayKey = (d) => new Date(d).toISOString().slice(0, 10)

function Kpi({ icon: Icon, label, value, hint, tone = 'brand' }) {
  const tones = {
    brand: 'bg-sky-soft text-brand',
    accent: 'bg-accent-soft text-accent',
    green: 'bg-emerald-50 text-emerald-600',
    navy: 'bg-navy text-white'
  }
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold tracking-tight text-navy">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </Card>
  )
}

function Ranking({ title, icon: Icon, rows, color }) {
  const max = Math.max(1, ...rows.map((r) => r[1]))
  return (
    <Card className="p-5">
      <p className="flex items-center gap-2 text-sm font-bold text-navy">
        <Icon className="h-4 w-4 text-slate-400" /> {title}
      </p>
      {rows.length === 0 ? (
        <p className="mt-6 text-sm text-slate-400">Pas encore de données.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map(([name, n]) => (
            <li key={name}>
              <div className="flex justify-between text-xs">
                <span className="truncate pr-3 font-medium text-slate-600">{name}</span>
                <span className="font-semibold text-navy">{n}</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${(n / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default function Overview({ quotes, messages, goTo, openQuote, openMessage }) {
  const stats = useMemo(() => {
    const now = Date.now()
    const last30 = quotes.filter((q) => now - new Date(q.createdAt) < 30 * DAY)
    const prev30 = quotes.filter((q) => {
      const age = now - new Date(q.createdAt)
      return age >= 30 * DAY && age < 60 * DAY
    })
    const confirmed = quotes.filter((q) => q.status === 'confirme').length
    const closed = quotes.filter((q) => ['confirme', 'annule'].includes(q.status)).length

    // 14 derniers jours
    const days = []
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now - i * DAY)
      days.push({ key: dayKey(d), label: d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }), q: 0, m: 0 })
    }
    const idx = Object.fromEntries(days.map((d, i) => [d.key, i]))
    quotes.forEach((q) => { const i = idx[dayKey(q.createdAt)]; if (i !== undefined) days[i].q++ })
    messages.forEach((m) => { const i = idx[dayKey(m.createdAt)]; if (i !== undefined) days[i].m++ })

    const count = (arr, get) => {
      const map = {}
      arr.forEach((x) => { const k = get(x); if (k) map[k] = (map[k] || 0) + 1 })
      return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 6)
    }

    return {
      newQuotes: quotes.filter((q) => q.status === 'nouveau').length,
      unread: messages.filter((m) => m.status === 'nouveau').length,
      last30: last30.length,
      trend: prev30.length ? Math.round(((last30.length - prev30.length) / prev30.length) * 100) : null,
      conversion: closed ? Math.round((confirmed / closed) * 100) : null,
      confirmed,
      days,
      pipeline: Object.keys(QUOTE_STATUSES).map((s) => [s, quotes.filter((q) => q.status === s).length]),
      specialties: count(quotes, (q) => q.specialty),
      countries: count(quotes, (q) => q.country && q.country.trim().replace(/^./, (c) => c.toUpperCase()))
    }
  }, [quotes, messages])

  const maxDay = Math.max(1, ...stats.days.map((d) => d.q + d.m))
  const recent = [
    ...quotes.map((q) => ({ ...q, kind: 'quote' })),
    ...messages.map((m) => ({ ...m, kind: 'message' }))
  ]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 7)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi icon={Sparkles} tone="accent" label="Nouveaux devis" value={stats.newQuotes} hint="À traiter" />
        <Kpi icon={Inbox} tone="brand" label="Messages non lus" value={stats.unread} hint={`${messages.length} au total`} />
        <Kpi
          icon={TrendingUp}
          tone="navy"
          label="Devis sur 30 jours"
          value={stats.last30}
          hint={stats.trend === null ? `${quotes.length} au total` : `${stats.trend >= 0 ? '+' : ''}${stats.trend} % vs 30 jours précédents`}
        />
        <Kpi
          icon={CheckCircle2}
          tone="green"
          label="Taux de confirmation"
          value={stats.conversion === null ? '—' : `${stats.conversion} %`}
          hint={`${stats.confirmed} séjour(s) confirmé(s)`}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr,1fr]">
        <Card className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-navy">Demandes reçues — 14 derniers jours</p>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand" /> Devis</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-sky" /> Messages</span>
            </div>
          </div>
          <div className="mt-6 flex h-48 items-end gap-1.5 sm:gap-2">
            {stats.days.map((d) => (
              <div key={d.key} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                <div className="pointer-events-none absolute -top-2 z-10 hidden -translate-y-full whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-[11px] text-white group-hover:block">
                  {d.label} · {d.q} devis · {d.m} msg
                </div>
                <div className="flex w-full flex-col-reverse overflow-hidden rounded-md">
                  <div className="bg-brand transition-all" style={{ height: `${(d.q / maxDay) * 160}px` }} />
                  <div className="bg-sky transition-all" style={{ height: `${(d.m / maxDay) * 160}px` }} />
                </div>
                {d.q + d.m === 0 && <div className="h-1 w-full rounded bg-slate-100" />}
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-1.5 sm:gap-2">
            {stats.days.map((d, i) => (
              <span key={d.key} className="flex-1 text-center text-[10px] text-slate-400">{i % 2 === 0 ? d.label : ''}</span>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <p className="text-sm font-bold text-navy">Suivi des devis</p>
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100">
            {stats.pipeline.map(([s, n]) =>
              n ? <div key={s} className={QUOTE_STATUSES[s].dot} style={{ width: `${(n / Math.max(1, quotes.length)) * 100}%` }} /> : null
            )}
          </div>
          <ul className="mt-5 space-y-2.5">
            {stats.pipeline.map(([s, n]) => (
              <li key={s}>
                <button onClick={() => goTo('quotes', s)} className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-slate-50">
                  <StatusChip status={s} map={QUOTE_STATUSES} />
                  <span className="flex items-center gap-2 font-semibold text-navy">
                    {n} <ArrowRight className="h-3.5 w-3.5 text-slate-300" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Ranking title="Interventions demandées" icon={Stethoscope} rows={stats.specialties} color="bg-brand" />
        <Ranking title="Pays des patients" icon={Globe} rows={stats.countries} color="bg-accent" />

        <Card className="p-5">
          <p className="text-sm font-bold text-navy">Activité récente</p>
          {recent.length === 0 ? (
            <Empty icon={Inbox} title="Aucune demande" text="Les demandes du site apparaîtront ici." />
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {recent.map((r) => (
                <li key={r.id}>
                  <button
                    onClick={() => (r.kind === 'quote' ? openQuote(r.id) : openMessage(r.id))}
                    className="flex w-full items-center gap-3 py-3 text-left"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${r.kind === 'quote' ? 'bg-sky-soft text-brand' : 'bg-slate-100 text-slate-500'}`}>
                      {r.kind === 'quote' ? <FileText className="h-4 w-4" /> : <Inbox className="h-4 w-4" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-navy">{r.name}</span>
                      <span className="block truncate text-xs text-slate-500">
                        {r.kind === 'quote' ? r.specialty : r.subject || 'Message'} · {timeAgo(r.createdAt)}
                      </span>
                    </span>
                    {r.status === 'nouveau' && <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}
