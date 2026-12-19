import { useEffect, useRef } from 'react'
export default function Cursor() {
  const el = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return
    document.body.classList.add('has-cursor')
    let x = 0, y = 0, tx = 0, ty = 0, raf
    const mv = (e) => { tx = e.clientX; ty = e.clientY }
    const loop = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2
      const big = document.querySelector('a:hover,button:hover') ? 2.2 : 1
      if (el.current) el.current.style.transform = `translate(${x - 12}px,${y - 12}px) scale(${big})`
      raf = requestAnimationFrame(loop) }
    window.addEventListener('mousemove', mv); loop()
    return () => { window.removeEventListener('mousemove', mv); cancelAnimationFrame(raf); document.body.classList.remove('has-cursor') }
  }, [])
  return <div ref={el} aria-hidden="true" className="fixed top-0 left-0 z-[100] w-6 h-6 rounded-full bg-flame mix-blend-multiply pointer-events-none hidden md:block transition-[scale]" />
}
