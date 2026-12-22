import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { EventsSection } from './components/sections/EventsSection'
import { HeroSection } from './components/sections/HeroSection'
import { ImpactSection } from './components/sections/ImpactSection'
import { CampaignSection } from './components/sections/CampaignSection'
import { ProgramsSection } from './components/sections/ProgramsSection'
import { NewsSection } from './components/sections/NewsSection'
import { NewsletterSection } from './components/sections/NewsletterSection'
import { PartnersSection } from './components/sections/PartnersSection'
import { QuoteSection } from './components/sections/QuoteSection'
import { StorySection } from './components/sections/StorySection'
import { WaysSection } from './components/sections/WaysSection'

function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* First stop for keyboard users: jumps past the header straight to the content. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-semibold focus:text-cream focus:outline-2 focus:outline-offset-2 focus:outline-sun"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <ImpactSection />
        <ProgramsSection />
        <CampaignSection />
        <StorySection />
        <EventsSection />
        <WaysSection />
        <PartnersSection />
        <QuoteSection />
        <NewsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
