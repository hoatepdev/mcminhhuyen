import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { EventMC } from './components/EventMC'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Resume } from './components/Resume'
import { Statement } from './components/Statement'
import { TVExperience } from './components/TVExperience'
import { VoiceTraining } from './components/VoiceTraining'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Statement />
        <TVExperience />
        <EventMC />
        <Gallery />
        <VoiceTraining />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
