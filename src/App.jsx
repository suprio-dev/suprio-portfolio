import { MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import Background from './components/layout/Background.jsx'
import BootScreen from './components/layout/BootScreen.jsx'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import ScrollProgress from './components/layout/ScrollProgress.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Education from './sections/Education.jsx'
import Hero from './sections/Hero.jsx'
import OpenSource from './sections/OpenSource.jsx'
import Projects from './sections/Projects.jsx'
import TechStack from './sections/TechStack.jsx'
import Cursor from './components/layout/Cursor.jsx'

// Show the intro only once per tab, and skip it for reduced motion or section links
const shouldBoot = () => {
  if (window.location.hash) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem('booted')
  } catch {
    return true
  }
}

export default function App() {
  const [booting, setBooting] = useState(shouldBoot)

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem('booted', 'yes')
    } catch {
      // storage blocked: the intro just shows again next time
    }
    setBooting(false)
  }, [])

  if (booting) return <BootScreen onDone={finishBoot} />

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <Background />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <OpenSource />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}