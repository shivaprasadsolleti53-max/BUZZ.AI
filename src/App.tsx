import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WorkflowSection } from './components/WorkflowSection'
import { TechnicalFocusSection } from './components/TechnicalFocusSection'
import { DraftPOStructurer } from './components/DraftPOStructurer'
import { PricingSection } from './components/PricingSection'
import { OnboardingSection } from './components/OnboardingSection'
import { Footer } from './components/Footer'
import { VoiceGuideWidget } from './components/VoiceGuideWidget'

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--ob-bg)] text-[var(--ob-ink)]">
      <Navbar />
      <main>
        <Hero />
        <WorkflowSection />
        <TechnicalFocusSection />
        <DraftPOStructurer />
        <PricingSection />
        <OnboardingSection />
      </main>
      <Footer />
      <VoiceGuideWidget />
    </div>
  )
}
