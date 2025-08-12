import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Home from './sections/Home.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Achievements from './sections/Achievements.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/Footer.jsx'
import {Toaster} from 'react-hot-toast'

function App() {
  useEffect(() => {
    const handleHash = () => {
      const el = document.querySelector(location.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  return (
    <div>
      <Toaster/>
      <Navbar />
      <main className="space-y-28 md:space-y-32 pt-24">
        <Home />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
