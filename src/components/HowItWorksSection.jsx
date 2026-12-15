const steps = [
  {
    n: '01',
    title: 'Nous échangeons 30 minutes',
    description: 'En visio ou sur place. Votre métier, vos outils actuels, ce qui vous prend du temps. Vous repartez avec un plan clair, même sans signer.',
  },
  {
    n: '02',
    title: 'J’installe votre système sur mesure',
    description: 'Formulaire, emails automatiques, devis, relances, connexion à votre Gmail et à vos tableaux. Configuré et testé en 5 jours.',
  },
  {
    n: '03',
    title: 'Une heure de prise en main, puis vous l’utilisez',
    description: 'Formation simple incluse. Le système est surveillé en continu : en cas de souci, j’interviens. Aucun jargon technique.',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how" className="bg-white py-16 md:py-24 border-b border-line">
      <div className="container-page">
        <div className="mb-12 max-w-2xl fade-in-up">
          <p className="eyebrow mb-3">La méthode</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            3 étapes, 7 jours, et c’est en place.
          </h2>
          <p className="text-lg text-slate-600">
            Inutile d’être à l’aise avec l’informatique : j’installe, je vous forme, vous utilisez.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.n} className="border-t-2 border-primary pt-6 fade-in-up">
              <p className="font-heading text-4xl font-extrabold text-accent mb-3">{step.n}</p>
              <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
