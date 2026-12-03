import { useEffect, useState } from 'react'
import { ArrowRight, ShieldCheck, Stethoscope, Clock, Hospital, Star, HeartPulse, PlaneLanding, Award } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import Marquee from './Marquee.jsx'
import Counter from './Counter.jsx'
import { whatsappLink } from '../lib/config.js'

const words = ['en Tunisie', 'en confiance', 'en sécurité', 'sereinement']

const trust = [
  { icon: Clock, label: 'Équipe médicale 24h/24' },
  { icon: Hospital, label: 'Cliniques modernes' },
  { icon: Stethoscope, label: 'Médecins qualifiés' },
  { icon: PlaneLanding, label: 'Accueil aéroport' },
  { icon: ShieldCheck, label: 'Sécurité garantie' },
  { icon: HeartPulse, label: 'Suivi post-opératoire' }
]

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="noise relative isolate overflow-hidden bg-navy-950 pt-28 text-white">
      {/* Fond : image + dégradés + aurores animées */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img src="/usma-main-img.png" alt="" className="h-full w-full animate-kenburns object-cover opacity-20 mix-blend-luminosity" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/70 via-navy-950/85 to-navy-950" />
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -left-32 top-10 -z-10 h-[460px] w-[460px] animate-aurora rounded-full bg-brand/40 blur-[110px]" />
      <div className="absolute -right-20 top-40 -z-10 h-[380px] w-[380px] animate-aurora rounded-full bg-accent/25 blur-[110px] [animation-delay:-6s]" />

      <div className="container-x grid items-center gap-14 pb-20 pt-10 lg:grid-cols-[1.3fr,1fr] lg:pb-28 lg:pt-16">
        <div>
          <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-4 text-xs text-white/80 backdrop-blur">
            <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              Depuis 1999
            </span>
            <span className="hidden sm:inline">Union des Services Médicaux et d'Assistance</span>
            <span className="sm:hidden">Tourisme médical</span>
          </div>

          <h1 className="mt-8 animate-fade-up text-[3rem] font-light leading-[1] tracking-[-0.045em] [animation-delay:.1s] sm:text-7xl lg:text-[5.6rem]">
            Se soigner
            <br />
            <span className="relative inline-flex h-[1.15em] overflow-hidden pb-[0.15em] align-bottom">
              <span key={i} className="animate-word-in">
                <span className="serif-accent text-gradient inline-block animate-shine pr-2">{words[i]}</span>
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl animate-fade-up text-base font-light leading-relaxed text-white/65 [animation-delay:.2s] sm:text-lg">
            Nous vous accompagnons dans le choix des meilleures cliniques, hôpitaux et médecins.
            Notre mission&nbsp;: des soins de haute qualité, dans un cadre sûr et confortable.
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:.3s]">
            <a href="#devis" className="btn-primary !px-7 !py-3.5">
              Obtenir un devis gratuit <ArrowRight className="btn-arrow h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-7 !py-3.5">
              <WhatsAppIcon className="h-4 w-4" /> Écrire sur WhatsApp
            </a>
          </div>

          <div className="mt-12 flex animate-fade-up items-center gap-4 [animation-delay:.4s]">
            <div className="flex -space-x-2">
              {[Stethoscope, HeartPulse, Award].map((Icon, k) => (
                <span key={k} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-navy-950 bg-white/10 text-sky backdrop-blur">
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-0.5 text-amber-300">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <p className="mt-0.5 text-white/60"><span className="font-semibold text-white">10 000+</span> patients accompagnés</p>
            </div>
          </div>
        </div>

        {/* Visuel droit : logo + orbites + cartes flottantes */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] animate-fade-up [animation-delay:.3s] lg:block">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/15" />
          <div className="absolute inset-12 rounded-full border border-white/10" />
          <div className="absolute inset-24 rounded-full bg-brand/30 blur-3xl" />
          <img
            src="/logo-usma.png"
            alt=""
            className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_90px_-10px_rgba(76,154,216,0.75)]"
          />

          <div className="absolute left-0 top-10 animate-float rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl">
            <p className="text-3xl font-light tracking-tight"><Counter value="20+" /></p>
            <p className="text-xs text-white/60">années d'expérience</p>
          </div>
          <div className="absolute right-0 top-1/3 animate-float-slow rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl [animation-delay:-3s]">
            <p className="text-3xl font-light tracking-tight"><Counter value="20+" /></p>
            <p className="text-xs text-white/60">pays partenaires</p>
          </div>
          <div className="absolute bottom-6 left-8 flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-card [animation-delay:-1.5s]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <div>
              <p className="text-sm font-semibold">Disponible maintenant</p>
              <p className="text-xs text-slate-500">Assistance 24h/24 — 7j/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau défilant */}
      <div className="border-t border-white/10 bg-white/[0.03] py-5">
        <Marquee speed="35s">
          {trust.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-3 whitespace-nowrap px-8 text-sm font-light text-white/70">
              <Icon className="h-4 w-4 text-sky" /> {label}
              <span className="ml-8 h-1 w-1 rounded-full bg-accent" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
