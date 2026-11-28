import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { EventMC } from './components/EventMC'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Resume } from './components/Resume'
import { SpeechCorrection } from './components/SpeechCorrection'
import { TVExperience } from './components/TVExperience'
import { VoiceTraining } from './components/VoiceTraining'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <TVExperience />
        <EventMC />
        <SpeechCorrection />
        <VoiceTraining />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
