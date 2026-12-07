import { ArrowRight, Stethoscope, Clock, Hospital } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { whatsappLink } from '../lib/config.js'

const badges = [
  { icon: Clock, label: 'Équipe médicale 24h/24' },
  { icon: Hospital, label: 'Cliniques modernes' },
  { icon: Stethoscope, label: 'Médecins qualifiés' }
]

const stats = [
  ['20+', 'ans'],
  ['10K+', 'patients'],
  ['20+', 'pays']
]

// Fondu de la photo vers le bleu de la bannière (à gauche et en bas)
const desktopMask = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 18%, #000 38%), linear-gradient(to top, transparent 0%, #000 22%)',
  WebkitMaskComposite: 'source-in',
  maskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 18%, #000 38%), linear-gradient(to top, transparent 0%, #000 22%)',
  maskComposite: 'intersect'
}
const mobileMask = {
  WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
  maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)'
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-dark">
      {/* Lueur douce aux couleurs du logo (dégradé, sans flou) */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(60% 80% at 0% 0%, rgba(42,123,192,0.35) 0%, transparent 60%), radial-gradient(50% 60% at 60% 100%, rgba(23,58,106,0.9) 0%, transparent 70%)'
        }}
        aria-hidden="true"
      />

      {/* Photo — ordinateur : moitié droite, fondue dans le design */}
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[54%] lg:block" aria-hidden="true">
        <img
          src="/images/banniere-main.webp"
          alt=""
          className="h-full w-full object-cover object-[35%_center]"
          style={desktopMask}
        />
      </div>

      {/* Photo — mobile : en haut, fondue vers le bas */}
      <div className="relative h-72 sm:h-96 lg:hidden" aria-hidden="true">
        <img src="/images/banniere-main.webp" alt="" className="h-full w-full object-cover object-[30%_18%]" style={mobileMask} />
      </div>

      <div className="container-x relative grid items-center pb-24 pt-2 lg:min-h-[640px] lg:grid-cols-2 lg:py-28">
        <div className="max-w-xl">
          <span className="eyebrow-light">Bienvenue à USMA Assistance</span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Se soigner en{' '}
            <span className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent">Tunisie</span>
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold uppercase tracking-wider text-sky">
            <span>Excellence médicale</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Sécurité garantie</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Confort assuré</span>
          </p>

          <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
            L'Union des Services Médicaux et d'Assistance vous accompagne dans le choix des
            meilleures cliniques, hôpitaux et médecins. Notre mission&nbsp;: garantir à chacun des
            soins de haute qualité dans un cadre sûr et confortable.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#devis" className="btn-primary !px-7 !py-3.5 text-base">
              Obtenir un devis gratuit <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn !px-7 !py-3.5 text-base bg-whatsapp text-white hover:brightness-95 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {badges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-full bg-white/[0.07] px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15">
                <Icon className="h-4 w-4 text-sky" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Cartes posées sur la photo (fond plein, sans effet flou) */}
        <div className="relative hidden h-full lg:block">
          <div className="absolute right-0 top-4 flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 shadow-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-semibold text-navy">Assistance 24h/24 — 7j/7</span>
          </div>

          <div className="absolute bottom-0 right-6 flex items-center gap-5 rounded-2xl bg-white p-4 pr-6 shadow-2xl">
            <img src="/logo-usma.png" alt="" className="h-14 w-14 rounded-full" />
            <div className="flex divide-x divide-slate-200">
              {stats.map(([v, l]) => (
                <div key={l} className="px-4 first:pl-0 last:pr-0">
                  <p className="text-2xl font-extrabold leading-none text-navy">{v}</p>
                  <p className="mt-1 text-xs text-slate-500">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Vague de transition */}
      <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 60h1440V20c-240 30-480 40-720 20S240 0 0 30v30Z" />
      </svg>
    </section>
  )
}
