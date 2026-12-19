import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const Block = ({ label, children, t }) => (
  <div className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-8 py-6 border-t-2" style={{ borderColor: t.accent }}>
    <h3 className="font-hand text-2xl" style={{ color: t.accent }}>{label}</h3>
    <p className="text-lg leading-relaxed max-w-2xl">{children}</p>
  </div>
)

export default function CaseStudy({ project: p, onClose, onNext }) {
  const ref = useRef(null)
  const t = p.theme
  useEffect(() => {
    ref.current?.scrollTo(0, 0); ref.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [p.id])
  return (
    <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={p.title}
      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto" style={{ background: t.bg, color: t.ink }}>
      <button onClick={onClose} className="fixed top-4 right-4 z-50 font-hand text-2xl px-4 py-1 border-[3px]" style={{ background: t.bg, borderColor: t.accent, color: t.accent }}>Close ✕</button>
      <div className="px-5 md:px-12 pt-20 pb-16 max-w-6xl mx-auto">
        <p className="font-hand text-2xl" style={{ color: t.accent }}>{p.cats.join(', ')}</p>
        <h2 className={`${t.font} text-[13vw] md:text-8xl leading-[0.95] mt-2`}>{p.title}</h2>
        <p className="text-xl md:text-2xl leading-relaxed max-w-3xl mt-6">{p.intro}</p>
        <div className="mt-8">
          <Block t={t} label="My role">{p.role}</Block>
          <Block t={t} label="The challenge">{p.problem}</Block>
          <Block t={t} label="Approach">{p.approach}</Block>
          <Block t={t} label="Outcome">{p.outcome}</Block>
        </div>
        {p.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="font-hand text-2xl px-5 py-2 hover:-translate-y-1 transition-transform" style={{ background: t.accent, color: t.bg }}>{l.label} ↗</a>
            ))}
          </div>
        )}
        <div className={`mt-14 gap-5 ${p.id === 'canva' ? 'columns-1 md:columns-2' : p.id === 'gcf' ? 'grid md:grid-cols-2' : 'grid'}`}>
          {p.gallery.map((src, i) => (
            <motion.img key={src} src={src} alt={`${p.title} visual ${i + 1}`} loading="lazy"
              initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-40px' }}
              className={`w-full mb-5 ${p.id === 'canva' ? 'break-inside-avoid' : ''} ${p.id === 'gcf' ? 'border border-black/10 shadow-md' : ''}`} />
          ))}
        </div>
        <div className="mt-12 flex justify-between">
          <button onClick={onClose} className="font-hand text-2xl underline" style={{ color: t.accent }}>Back to all work</button>
          <button onClick={onNext} className="font-hand text-2xl px-5 py-2" style={{ background: t.accent, color: t.bg }}>Next project</button>
        </div>
      </div>
    </motion.div>
  )
}
