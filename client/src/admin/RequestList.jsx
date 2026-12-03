import { useMemo, useState } from 'react'
import { Search, Download, Inbox } from 'lucide-react'
import { Card, StatusChip, Empty } from './ui.jsx'
import { timeAgo, fmtDate } from './constants.js'

// Liste filtrable (devis ou messages)
export default function RequestList({ items, statuses, filter, setFilter, onOpen, columns, searchKeys, onExport, emptyText }) {
  const [q, setQ] = useState('')

  const counts = useMemo(() => {
    const c = { all: items.length }
    Object.keys(statuses).forEach((s) => (c[s] = items.filter((i) => i.status === s).length))
    return c
  }, [items, statuses])

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return items.filter(
      (i) =>
        (filter === 'all' || i.status === filter) &&
        (!needle || searchKeys.some((k) => String(i[k] ?? '').toLowerCase().includes(needle)))
    )
  }, [items, filter, q, searchKeys])

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-1 overflow-x-auto">
          {[['all', 'Tous'], ...Object.entries(statuses).map(([k, v]) => [k, v.label])].map(([k, label]) => (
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
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher…" className="input !py-2 pl-10" />
          </div>
          <button onClick={() => onExport(rows)} className="btn border border-slate-200 !px-4 !py-2 text-slate-600 hover:border-navy hover:text-navy" title="Exporter en CSV (Excel)">
            <Download className="h-4 w-4" /> <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <Empty icon={Inbox} title="Aucun résultat" text={items.length ? 'Essayez un autre filtre ou une autre recherche.' : emptyText} />
      ) : (
        <>
          {/* Tableau (ordinateur) */}
          <table className="hidden w-full text-left text-sm md:table">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                {columns.map((c) => <th key={c.label} className="px-4 py-3 font-semibold">{c.label}</th>)}
                <th className="px-4 py-3 font-semibold">Statut</th>
                <th className="px-4 py-3 font-semibold">Reçu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.id} onClick={() => onOpen(r.id)} className="cursor-pointer transition hover:bg-sky-soft/50">
                  {columns.map((c, i) => (
                    <td key={c.label} className={`max-w-[240px] truncate px-4 py-3.5 ${i === 0 ? 'font-semibold text-navy' : 'text-slate-600'}`}>
                      {i === 0 && r.status === 'nouveau' && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />}
                      {c.get(r) || <span className="text-slate-300">—</span>}
                    </td>
                  ))}
                  <td className="px-4 py-3.5"><StatusChip status={r.status} map={statuses} /></td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-500" title={fmtDate(r.createdAt)}>{timeAgo(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Cartes (mobile) */}
          <ul className="divide-y divide-slate-100 md:hidden">
            {rows.map((r) => (
              <li key={r.id}>
                <button onClick={() => onOpen(r.id)} className="w-full p-4 text-left">
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate font-semibold text-navy">
                      {r.status === 'nouveau' && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />}
                      {columns[0].get(r)}
                    </span>
                    <StatusChip status={r.status} map={statuses} />
                  </div>
                  <p className="mt-1 truncate text-sm text-slate-500">{columns[1]?.get(r)}</p>
                  <p className="mt-1 text-xs text-slate-400">{timeAgo(r.createdAt)}</p>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}
