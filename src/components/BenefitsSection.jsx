import { Zap, Clock, Mail, TrendingUp } from 'lucide-react'

const benefits = [
  {
    Icon: Zap,
    title: 'Un devis professionnel en quelques minutes',
    description: 'Vous indiquez les lignes et le montant : le devis est mis en page en PDF avec TVA, acompte et mentions légales, puis envoyé au client.',
  },
  {
    Icon: Clock,
    title: 'Chaque demande reçoit une réponse immédiate',
    description: 'Accusé de réception automatique, demandes urgentes signalées : vous rappelez les bons clients en priorité.',
  },
  {
    Icon: Mail,
    title: 'Des relances qui partent toutes seules',
    description: 'Plus aucun devis oublié dans une boîte mail : les relances partent à 3 et 7 jours et s’arrêtent dès que vous indiquez que le client a répondu.',
  },
  {
    Icon: TrendingUp,
    title: 'Du temps rendu dès le premier mois',
    description: 'Des heures de bureau en moins chaque semaine, à consacrer à vos chantiers ou à vos proches.',
  },
]

export default function BenefitsSection() {
  return (
    <section className="bg-paper py-16 md:py-24 border-b border-line">
      <div className="container-page">
        <div className="mb-12 max-w-2xl fade-in-up">
          <p className="eyebrow mb-3">Ce qui change</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Ce qu’ArtiDoc Pro change pour vous
          </h2>
          <p className="text-lg text-slate-600">
            Des automatisations simples, installées et suivies par un interlocuteur unique : en visio partout en France, ou sur place entre Troyes et Auxerre.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map(({ Icon, title, description }) => (
            <div key={title} className="bg-white border border-line rounded-lg p-7 fade-in-up">
              <div className="w-11 h-11 rounded-md bg-primary flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
