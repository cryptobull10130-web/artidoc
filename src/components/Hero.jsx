import { FileCheck2, Mail, Clock } from 'lucide-react'

// Plan de maison dessiné au trait (vue de dessus) : murs, cloisons, portes, fenêtres
function HousePlan() {
  const p = { pathLength: 1, fill: 'none', stroke: '#0F2942', strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg
      className="plan-draw absolute right-[-150px] top-[230px] w-[560px] rotate-90 opacity-[0.12] md:rotate-0 md:right-[-6%] md:top-1/2 md:-translate-y-1/2 md:w-[760px] md:opacity-20 max-w-none"
      viewBox="0 0 600 420"
      aria-hidden="true"
    >
      {/* Murs extérieurs */}
      <rect x="20" y="20" width="560" height="380" strokeWidth="6" {...p} />
      {/* Cloisons */}
      <path d="M260 20 V180 M260 230 V400" strokeWidth="4" {...p} />
      <path d="M20 210 H180 M220 210 H260" strokeWidth="4" {...p} />
      <path d="M400 20 V140 M400 190 V260 H580" strokeWidth="4" {...p} />
      {/* Portes (arcs d'ouverture) */}
      <path d="M180 210 A40 40 0 0 1 220 250" strokeWidth="2" {...p} />
      <path d="M260 180 A50 50 0 0 0 310 230" strokeWidth="2" {...p} />
      <path d="M400 140 A50 50 0 0 1 450 190" strokeWidth="2" {...p} />
      {/* Fenêtres */}
      <path d="M80 20 H160 M80 26 H160 M440 400 H530 M440 394 H530 M580 300 V370 M574 300 V370" strokeWidth="2" {...p} />
      {/* Cuisine / salle d'eau */}
      <rect x="290" y="300" width="90" height="70" strokeWidth="2" {...p} />
      <rect x="440" y="50" width="110" height="60" rx="18" strokeWidth="2" {...p} />
      {/* Cotes */}
      <path d="M20 412 H580 M20 406 V418 M580 406 V418" strokeWidth="1.5" {...p} />
    </svg>
  )
}

const events = [
  { Icon: FileCheck2, title: 'Devis n° D-2026-042 envoyé en PDF', detail: 'copie rangée dans votre Google Drive' },
  { Icon: Mail, title: 'Relance envoyée automatiquement', detail: 'à M. Dupont, il y a 12 s' },
  { Icon: Clock, title: 'Nouvelle demande urgente', detail: 'fuite d’eau à Auxon, alerte envoyée', strong: true },
]

export default function Hero() {
  return (
    <section className="relative bg-paper text-primary overflow-hidden border-b border-line">
      {/* Fond animé : quadrillage qui glisse + plan de maison qui se dessine */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none" aria-hidden="true" />
      <HousePlan />

      <div className="container-page py-16 md:py-24 lg:py-28 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-5">Artisans du BTP · partout en France, en visio ou sur place</p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.05] mb-6">
              Récupérez 15 heures par semaine
              <br />
              <span className="text-accent">sur votre administratif.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 max-w-xl">
              Devis, relances, suivi des clients : tout est automatisé. Vous validez, le système envoie.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-4 rounded-md transition-colors"
              >
                Demander une démo gratuite
              </a>
              <a
                href="#tarifs"
                className="inline-flex items-center justify-center bg-white/70 border border-primary/25 hover:border-primary text-primary font-semibold px-8 py-4 rounded-md transition-colors"
              >
                Voir les tarifs
              </a>
            </div>

            <p className="text-sm text-slate-600">
              À partir de 49 € HT/mois · Installation offerte · Sans engagement
            </p>
          </div>

          {/* Aperçu de ce que fait le système */}
          <div className="hidden lg:block">
            <div className="bg-white border border-line rounded-lg shadow-[0_12px_40px_-12px_rgba(15,41,66,0.25)] p-6">
              {events.map(({ Icon, title, detail, strong }, i) => (
                <div
                  key={title}
                  className={`flex items-center gap-4 ${i < events.length - 1 ? 'pb-4 mb-4 border-b border-line' : ''}`}
                >
                  <div className="bg-paper border border-line p-2.5 rounded-md">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-primary">{title}</p>
                    <p className={`text-xs ${strong ? 'text-accent font-bold' : 'text-slate-500'}`}>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
