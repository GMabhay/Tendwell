import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Navbar } from './components/layout/Navbar'
import { HeroSection } from './components/sections/HeroSection'
import { ImpactSection } from './components/sections/ImpactSection'

function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroSection />
        <ImpactSection />
      </main>
    </div>
  )
}

export default App
