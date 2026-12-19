import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/content.js'

const layouts = ['md:col-span-7 md:-rotate-1', 'md:col-span-5 md:mt-24 md:rotate-1', 'md:col-span-5 md:-mt-8 md:rotate-[0.5deg]', 'md:col-span-7 md:mt-10 md:-rotate-[0.5deg]']

export default function Work({ onOpen }) {
  const [hover, setHover] = useState(null)
  return (
    <section id="work" className="bg-flame px-5 md:px-10 py-24 overflow-hidden">
      <div className="overflow-hidden -mx-10 mb-12 font-display text-5xl md:text-8xl text-lilac whitespace-nowrap" aria-hidden="true">
        <div className="marquee inline-block">{Array(8).fill('SELECTED WORK ★ ').join('')}</div>
      </div>
      <h2 className="sr-only">Selected work</h2>
      <div className="grid md:grid-cols-12 gap-8 md:gap-12">
        {projects.map((p, i) => (
          <motion.button key={p.id} onClick={() => onOpen(p.id)} onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}
            initial={false} whileInView={{ clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            className={`text-left group relative ${layouts[i]}`} aria-label={`Open case study: ${p.title}`}>
            <div className="relative overflow-hidden border-[3px] border-ink" style={{ background: p.theme.bg }}>
              <img src={p.cover[0]} alt="" loading="lazy" className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity bg-gradient-to-t from-black/70 to-transparent">
                <span className="font-hand text-2xl text-white">Open case study</span>
              </div>
            </div>
            <div className="mt-3 flex items-start gap-3">
              <span className="font-display text-6xl leading-none outline-text">{p.no}</span>
              <div>
                <h3 className="font-display text-3xl md:text-4xl text-paper">{p.title}</h3>
                <p className="font-hand text-xl text-lilac">{p.cats.join(', ')}</p>
                <motion.p animate={{ height: hover === p.id ? 'auto' : 0, opacity: hover === p.id ? 1 : 0 }} className="overflow-hidden text-paper text-sm max-w-md hidden md:block">{p.intro.slice(0, 130)}…</motion.p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
