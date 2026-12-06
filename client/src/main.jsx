import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { initMetaPixel } from './lib/metaPixel.js'

// Pages chargées à part, uniquement quand on en a besoin
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))
const SpecialtyPage = lazy(() => import('./pages/SpecialtyPage.jsx'))

const path = window.location.pathname.replace(/\/+$/, '')
const specialtyMatch = path.match(/^\/specialites\/([a-z0-9-]+)$/)

if (path === '/specialites') window.location.replace('/#specialites')

// Pixel Meta sur le site public (jamais dans l'espace admin)
if (!path.startsWith('/admin')) initMetaPixel()

const fallback = <div className="grid min-h-screen place-items-center text-slate-400">Chargement…</div>

let page = <App />
if (path.startsWith('/admin')) page = <AdminApp />
else if (specialtyMatch) page = <SpecialtyPage slug={specialtyMatch[1]} />

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={fallback}>{page}</Suspense>
  </React.StrictMode>
)
