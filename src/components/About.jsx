import { about, education } from '../data/content.js'
export default function About() {
  return (
    <section id="about" className="relative bg-lilac px-5 md:px-10 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <h2 className="font-display text-6xl md:text-8xl leading-[0.9]">THIS IS NOT JUST A PORTFOLIO.<br /><span className="text-flame">IT’S HOW I THINK.</span></h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg leading-relaxed">
          {about.map((a) => <p key={a}>{a}</p>)}
          <ul className="pt-4 space-y-3">
            {education.map((e) => (
              <li key={e.t} className="bg-paper border-[3px] border-ink px-4 py-3 rotate-[-0.5deg] odd:rotate-[0.7deg]"><b>{e.t}</b><br /><span className="text-sm">{e.s}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
