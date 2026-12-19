import { motion } from 'framer-motion'
import { skills } from '../data/content.js'
export default function Skills() {
  return (
    <section id="skills" className="bg-ink text-sky px-5 md:px-10 py-24">
      <h2 className="font-display text-6xl md:text-8xl mb-12">TOOLKIT</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((s, i) => (
          <motion.div key={s.g} whileHover={{ rotate: i % 2 ? 1.5 : -1.5, y: -6 }} className={`${s.c} p-6 border-[3px] border-sky`}>
            <h3 className="font-display text-2xl mb-4">{s.g}</h3>
            <ul className="flex flex-wrap gap-2">
              {s.i.map((x) => <li key={x} className="font-hand text-xl border-2 border-current px-3 py-0.5 hover:bg-current hover:[&>*]:invert transition-colors">{x}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
