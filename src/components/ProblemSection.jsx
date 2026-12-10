import { Moon, PhoneMissed, FolderOpen, HelpCircle } from 'lucide-react'

const problems = [
  {
    Icon: Moon,
    title: 'Vous finissez vos devis le soir à 22 h',
    description: 'Après une journée de chantier, la paperasse vous attend au lieu de votre famille.',
  },
  {
    Icon: PhoneMissed,
    title: 'Vos prospects vous échappent',
    description: 'Vous répondez trois jours plus tard : le client a déjà signé avec un concurrent.',
  },
  {
    Icon: FolderOpen,
    title: "L'administratif déborde sur le week-end",
    description: "Relances d'impayés, suivi des clients, emails sans réponse : tout s'accumule.",
  },
  {
    Icon: HelpCircle,
    title: 'Vous savez qu’il faut s’équiper, sans savoir par où commencer',
    description: 'Les logiciels sont compliqués, chers, ou pensés pour d’autres métiers que le vôtre.',
  },
]

export default function ProblemSection() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-line">
      <div className="container-page">
        <div className="mb-12 max-w-2xl fade-in-up">
          <p className="eyebrow mb-3">Le constat</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Vous vous reconnaissez ?</h2>
          <p className="text-lg text-slate-600">
            La plupart des artisans du BTP passent 15 à 20 heures par semaine sur ces tâches.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-line border border-line">
          {problems.map(({ Icon, title, description }) => (
            <div key={title} className="bg-white p-7 fade-in-up">
              <Icon className="w-6 h-6 text-accent mb-4" strokeWidth={1.75} />
              <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
