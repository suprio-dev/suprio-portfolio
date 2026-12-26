import { MotionConfig } from 'motion/react'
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
import Background from './components/layout/Background.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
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