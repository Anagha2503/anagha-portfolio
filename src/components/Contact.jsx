import { profile } from '../data/content.js'
export default function Contact() {
  return (
    <section id="contact" className="bg-violet text-paper px-5 md:px-10 pt-24 pb-10">
      <h2 className="font-display text-[14vw] md:text-[10vw] leading-[0.85] text-sky">LET’S MAKE SOMETHING.</h2>
      <a href={`mailto:${profile.email}`} className="inline-block mt-8 font-hand text-2xl md:text-4xl underline break-all hover:text-flame">{profile.email}</a>
      <p className="font-hand text-2xl mt-3">{profile.location}</p>
      <div className="flex flex-wrap gap-3 mt-8">
        {profile.socials.filter((s) => s.href && s.href !== '#').map((s) => <a key={s.label} href={s.href} className="btn text-sky">{s.label}</a>)}
        <a href={profile.cvPdf} target="_blank" rel="noreferrer" className="btn text-sky bg-flame border-flame text-paper">Download CV</a>
      </div>
      <p className="mt-16 text-sm opacity-70">© 2026 Anagha Shetty</p>
    </section>
  )
}
