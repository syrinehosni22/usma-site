import { ArrowRight, ShieldCheck, Stethoscope, Clock, Hospital, Star } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { whatsappLink } from '../lib/config.js'

const badges = [
  { icon: Clock, label: 'Équipe médicale 24h/24' },
  { icon: Hospital, label: 'Cliniques modernes' },
  { icon: Stethoscope, label: 'Médecins qualifiés' }
]

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-dark">
      <img
        src="/usma-main-img.png"
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-dark/85 to-navy/40" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="absolute -left-40 -top-40 -z-10 h-[480px] w-[480px] rounded-full bg-brand/30 blur-3xl" />

      <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-[1.25fr,1fr] lg:py-28">
        <div>
          <span className="eyebrow-light">
            <ShieldCheck className="h-3.5 w-3.5" /> Bienvenue à USMA Assistance
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Se soigner en{' '}
            <span className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent">
              Tunisie
            </span>
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold uppercase tracking-wider text-sky">
            <span>Excellence médicale</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Sécurité garantie</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>Confort assuré</span>
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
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
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 backdrop-blur"
              >
                <Icon className="h-4 w-4 text-sky" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Carte flottante */}
        <div className="relative hidden lg:block">
          <div className="animate-float rounded-3xl bg-white/10 p-8 ring-1 ring-white/20 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <img src="/logo-usma.png" alt="" className="h-16 w-16 rounded-full ring-4 ring-white/20" />
              <div>
                <p className="text-lg font-bold text-white">USMA Assistance</p>
                <p className="text-sm text-sky">Depuis 1999 à vos côtés</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                ['20+', 'Ans'],
                ['10K+', 'Patients'],
                ['20+', 'Pays']
              ].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-white/10 py-4">
                  <p className="text-2xl font-extrabold text-white">{v}</p>
                  <p className="text-xs text-white/70">{l}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-white p-5">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm font-semibold text-navy">
                Un accompagnement de A à Z, de votre arrivée à votre retour.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Équipe médicale et paramédicale disponible 24h/24 — 7j/7
              </p>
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
