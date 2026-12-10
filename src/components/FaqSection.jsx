import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Combien ça coûte concrètement ?',
    a: "Le Pack Artisan Automatisé™ coûte 1 500 € TTC, payés une seule fois, sans abonnement caché. Le système vous appartient. La maintenance est optionnelle, à 250 € par mois, si vous souhaitez que je gère les évolutions à votre place.",
  },
  {
    q: 'Faut-il être à l’aise avec l’informatique ?',
    a: "Si vous savez envoyer un email et utiliser WhatsApp, vous saurez utiliser ArtiDoc Pro. Tout passe par des outils simples que je configure pour vous. Une heure de formation est incluse, et je reste joignable en cas de besoin.",
  },
  {
    q: 'Et si l’automatisation se trompe avec mes clients ?',
    a: "Le système trie et qualifie les demandes (besoin, coordonnées, urgence). C’est toujours vous qui validez chaque devis avant son envoi. L’automatisation accélère votre travail, elle ne le remplace pas.",
  },
]

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section className="bg-paper py-16 md:py-24 border-b border-line">
      <div className="container-page max-w-3xl">
        <div className="mb-10 fade-in-up">
          <p className="eyebrow mb-3">Questions fréquentes</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Les questions qu’on me pose le plus
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-line rounded-lg overflow-hidden fade-in-up"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-paper transition-colors"
                aria-expanded={openIdx === idx}
              >
                <span className="text-lg font-semibold text-primary pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-5">
                  <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
