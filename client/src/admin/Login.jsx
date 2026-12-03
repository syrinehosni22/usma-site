import { useState } from 'react'
import { Lock, Loader2, ArrowRight, AlertCircle } from 'lucide-react'
import { login } from './api.js'

export default function Login({ onSuccess }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(password)
      onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-navy-dark px-5">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      <form onSubmit={submit} className="relative w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <img src="/logo-usma.png" alt="USMA Assistance" className="mx-auto h-20 w-20 rounded-full" />
        <h1 className="mt-5 text-center text-2xl font-extrabold text-navy">Espace admin</h1>
        <p className="mt-1 text-center text-sm text-slate-500">Demandes de devis et messages</p>

        <label htmlFor="pwd" className="label mt-8">Mot de passe</label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="pwd"
            type="password"
            autoFocus
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input pl-11"
            placeholder="••••••••"
            required
          />
        </div>

        {error && (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-navy mt-6 w-full !py-3.5 disabled:opacity-60">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Se connecter <ArrowRight className="h-4 w-4" /></>}
        </button>

        <a href="/" className="mt-6 block text-center text-xs text-slate-400 hover:text-navy">← Retour au site</a>
      </form>
    </div>
  )
}
