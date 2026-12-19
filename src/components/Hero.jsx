import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/content.js'

const rot = [-8, 6, -3, 9]
const pos = ['md:left-[4%] md:top-[56%]', 'md:left-[16%] md:top-[44%]', 'md:left-[28%] md:top-[62%]', 'md:left-[8%] md:top-[72%]']

export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, -80])
  const mega = useTransform(scrollY, [0, 600], [0, 60])
  return (
    <section id="top" className="relative min-h-screen overflow-hidden px-5 md:px-10 pt-24 pb-24 bg-sky">
      <p className="font-hand text-2xl md:text-3xl">Strategic Design Portfolio, 2026</p>
      <p className="max-w-md mt-3 text-lg md:text-xl leading-relaxed relative z-20">{profile.philosophy}</p>

      <h1 className="relative mt-8 mb-8 md:absolute md:right-[4%] md:top-16 md:mt-0 md:mb-0 z-10 text-right font-display leading-[0.82] text-[16vw] sm:text-[15vw] md:text-[10vw]" aria-label={profile.name}>
        {'ANAGHA'.split('').map((c, i) => (
          <motion.span key={i} className="inline-block outline-text" initial={{ y: 80, opacity: 0, rotate: i % 2 ? 6 : -6 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
            whileHover={{ y: -12, rotate: i % 2 ? -6 : 6 }} transition={{ delay: 0.05 * i, type: 'spring', stiffness: 160 }}>{c}</motion.span>
        ))}
        <br />
        {'SHETTY'.split('').map((c, i) => (
          <motion.span key={i} className="inline-block text-ink" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            whileHover={{ y: -12, rotate: i % 2 ? -6 : 6 }} transition={{ delay: 0.4 + 0.05 * i, type: 'spring', stiffness: 160 }}>{c}</motion.span>
        ))}
      </h1>

      <motion.img src={`${import.meta.env.BASE_URL}img/hero/portrait.png`} alt="Portrait of Anagha Shetty smiling" style={{ y }}
        className="absolute right-0 bottom-32 md:right-[6%] md:bottom-0 z-[5] w-[48vw] md:w-[30vw] max-w-[460px] drop-shadow-[0_0_0_#fff]" fetchpriority="high" />
      <motion.img src={`${import.meta.env.BASE_URL}img/hero/megaphone.png`} alt="" aria-hidden="true" style={{ y: mega }}
        className="absolute left-[-6%] bottom-32 md:left-[4%] md:bottom-8 w-[36vw] md:w-[24vw] max-w-[340px] z-[4]" />

      {profile.tags.map((t, i) => (
        <motion.span key={t} className={`sticker absolute z-20 left-[8%] bottom-[34%] ${pos[i]} hidden md:inline-block`} style={{ rotate: rot[i] }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 + i * 0.12, type: 'spring' }} whileHover={{ scale: 1.15, rotate: 0 }}>{t}</motion.span>
      ))}
      <p className="relative z-20 md:absolute md:left-[4%] md:top-[40%] mt-4 md:mt-0 mb-36 md:mb-0 font-display text-xl sm:text-2xl md:text-4xl max-w-[52%] md:max-w-xs leading-tight">{profile.descriptor}</p>

      <div className="relative md:absolute md:bottom-0 md:inset-x-0 -mx-5 md:mx-0 z-30 bg-violet px-5 md:px-10 py-5 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="btn text-sky bg-flame border-flame text-paper">Explore my work</a>
          <a href={profile.cvPdf} target="_blank" rel="noreferrer" className="btn text-sky">Visit my CV</a>
          <a href="#contact" className="btn text-sky">Get in touch</a>
        </div>
        <p className="font-hand text-xl text-paper text-right hidden sm:block">{profile.degree}<br />{profile.university}</p>
      </div>
    </section>
  )
}
