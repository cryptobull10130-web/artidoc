import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import BenefitsSection from './components/BenefitsSection'
import HowItWorksSection from './components/HowItWorksSection'
import PricingSection from './components/PricingSection'
import ContactForm from './components/ContactForm'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import useScrollReveal from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()

  return (
    <div className="min-h-screen bg-paper">
      <Hero />
      <ProblemSection />
      <BenefitsSection />
      <HowItWorksSection />
      <PricingSection />
      <ContactForm />
      <FaqSection />
      <Footer />
    </div>
  )
}
