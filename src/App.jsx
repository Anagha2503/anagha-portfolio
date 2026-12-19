import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Cursor from './components/Cursor.jsx'
import { projects } from './data/content.js'

export default function App() {
  const [openId, setOpenId] = useState(null)
  const project = projects.find((p) => p.id === openId)
  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    document.title = project ? `${project.title} | Anagha Shetty` : 'Anagha Shetty | Strategic Design Portfolio'
  }, [project])
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Work onOpen={setOpenId} />
        <About />
        <Skills />
        <Contact />
      </main>
      <AnimatePresence>
        {project && <CaseStudy key={project.id} project={project} onClose={() => setOpenId(null)}
          onNext={() => setOpenId(projects[(projects.indexOf(project) + 1) % projects.length].id)} />}
      </AnimatePresence>
    </>
  )
}
