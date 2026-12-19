import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/content.js'

const links = [['work', 'Work'], ['about', 'About'], ['skills', 'Toolkit'], ['contact', 'Contact']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-5 md:px-10 py-4 mix-blend-normal">
      <a href="#top" className="font-display text-2xl bg-ink text-sky px-3 py-1 -rotate-2 hover:rotate-2 transition-transform" aria-label="Anagha Shetty, home">AS</a>
      <nav aria-label="Main" className="hidden md:flex gap-2 font-hand text-2xl">
        {links.map(([id, l]) => (
          <a key={id} href={`#${id}`} className="px-4 py-1 bg-violet text-sky hover:bg-flame hover:text-paper hover:-rotate-3 transition-all">{l}</a>
        ))}
        <a href={profile.cvPdf} target="_blank" rel="noreferrer" className="px-4 py-1 bg-ink text-sky hover:rotate-3 transition-transform">CV</a>
      </nav>
      <button className="md:hidden font-hand text-2xl bg-ink text-sky px-4 py-1" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ clipPath: 'circle(0% at 90% 5%)' }} animate={{ clipPath: 'circle(150% at 90% 5%)' }} exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.5 }} className="fixed inset-0 -z-10 bg-violet flex flex-col justify-center gap-4 px-8 md:hidden">
            {links.map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="font-display text-6xl text-sky">{l}</a>
            ))}
            <a href={profile.cvPdf} target="_blank" rel="noreferrer" className="font-display text-6xl text-lilac">CV</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
