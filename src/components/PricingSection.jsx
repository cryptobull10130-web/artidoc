import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Essentiel',
    price: 49,
    regular: 69,
    pitch: 'Ne plus perdre une seule demande de devis.',
    features: [
      'Formulaire de demande de devis en ligne',
      'Accusé de réception immédiat au client',
      'Alerte instantanée pour les urgences',
      'Relance automatique à 3 jours',
      'Anti-spam et désinscription conforme au RGPD',
    ],
  },
  {
    name: 'Pro',
    price: 89,
    regular: 119,
    featured: true,
    pitch: 'Des devis qui partent et se relancent tout seuls.',
    features: [
      'Tout Essentiel',
      'Devis en PDF envoyé par email en un clic',
      'Relances du devis à 3 et 7 jours',
      'Copie de chaque devis rangée dans votre Google Drive',
    ],
  },
  {
    name: 'Complet',
    price: 199,
    regular: 249,
    pitch: 'Plus d’avis Google, plus de clients.',
    features: [
      'Tout Pro',
      'Demande d’avis Google après chaque chantier',
      'Factures numérotées en PDF et relance des impayés',
      'Rapport mensuel par email : demandes, devis, taux de signature',
    ],
  },
]

export default function PricingSection() {
  return (
    <section id="tarifs" className="bg-paper py-16 md:py-24 border-b border-line">
      <div className="container-page">
        <div className="mb-10 max-w-2xl fade-in-up">
          <p className="eyebrow mb-3">Tarifs</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Un abonnement simple, sans frais d’installation.
          </h2>
          <p className="text-lg text-slate-600">
            Installation offerte, sans engagement, résiliable chaque mois. Vos données restent dans
            votre propre compte Google.
          </p>
        </div>

        <div className="border border-accent bg-white px-5 py-4 mb-8 rounded-md fade-in-up">
          <p className="text-primary">
            <span className="font-bold text-accent">Offre fondateur :</span> pour les 5 premiers artisans,
            partout en France, le premier mois est offert et le prix réduit est garanti tant
            qu’ils restent abonnés.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col bg-white rounded-lg p-7 fade-in-up ${
                plan.featured ? 'border-2 border-primary shadow-[0_12px_40px_-16px_rgba(15,41,66,0.35)]' : 'border border-line'
              }`}
            >
              {plan.featured && (
                <p className="absolute -top-3 left-7 bg-primary text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded">
                  Recommandé
                </p>
              )}
              <h3 className="text-xl font-bold text-primary mb-1">{plan.name}</h3>
              <p className="text-slate-600 text-sm mb-5 min-h-[2.5rem]">{plan.pitch}</p>
              <div className="mb-6">
                <p className="text-sm text-slate-500 mb-1">
                  Tarif standard <span className="line-through">{plan.regular} €</span>
                </p>
                <p>
                  <span className="font-heading text-5xl font-extrabold text-primary">{plan.price} €</span>
                  <span className="text-slate-600"> HT / mois</span>
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent mt-2">
                  Tarif fondateur · 5 premiers artisans
                </p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-slate-700">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" strokeWidth={2.25} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`text-center font-semibold py-3 rounded-md transition-colors ${
                  plan.featured
                    ? 'bg-accent hover:bg-accent-hover text-white'
                    : 'border border-primary/30 hover:border-primary text-primary'
                }`}
              >
                Choisir {plan.name}
              </a>
            </div>
          ))}
        </div>

        <p className="text-sm text-slate-600 mt-8 fade-in-up">
          Besoin sur mesure (plusieurs métiers, outils spécifiques, gestion comptable) ? Je vous
          propose un forfait sur devis.
        </p>
      </div>
    </section>
  )
}
