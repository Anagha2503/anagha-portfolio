// ✏️ EDIT HERE: all text, links and image lists live in this file.
const img = (folder, ids) => ids.map((n) => `${import.meta.env.BASE_URL}img/${folder}/${n}.webp`)
const EDIT = 'Add this later: your own words here.'

export const profile = {
  name: 'Anagha Shetty',
  philosophy: 'I design with intent, finding simple, thoughtful solutions to everyday problems. I care about making things that feel honest, useful, and kind.',
  descriptor: 'Strategic Thinker. Creative Problem Solver. Designer.',
  degree: 'BDes Strategic Design Management',
  university: 'Atlas SkillTech University, Mumbai',
  email: 'anagha.shetty.bdes2028@atlasskilltech.university',
  location: 'Mumbai, India',
  cvPdf: `${import.meta.env.BASE_URL}Anagha_Shetty_CV.pdf`,
  cvOnline: 'https://angry-cyan-s84mqk1ugi.edgeone.app/',
  tags: ['Campaign Design', 'Experience Design', 'System Thinking', 'Visual Storytelling'],
  socials: [ // ✏️ replace '#' with your real links
    { label: 'LinkedIn', href: '#' }, { label: 'Instagram', href: '#' }, { label: 'Behance', href: '#' },
  ],
}

export const about = [
  'I study Strategic Design Management, which means I spend my time in the space between a messy problem and a finished idea: asking who is affected, what they actually do, and what a simple fix would look like.',
  'My work so far spans brand strategy, digital marketing, design research and community-driven projects. I like moving between strategy and execution, from an insight on a Miro board to the poster on the wall.',
  'I use AI tools to speed up research, explore creative options and tidy up workflows. The thinking and the taste stay mine.',
]
export const education = [
  { t: 'BDes, Strategic Design Management', s: 'Atlas SkillTech University, Mumbai. Third year, 2024 to 2028' },
  { t: 'HSC, Science Stream', s: 'SVKM’s Mithibai College, Mumbai. 2022 to 2024' },
]
export const skills = [
  { g: 'Strategy & Research', c: 'bg-flame text-paper', i: ['Brand strategy & positioning', 'User research & synthesis', 'Market & competitor analysis', 'Data interpretation'] },
  { g: 'Branding & Communication', c: 'bg-violet text-paper', i: ['Campaign ideation', 'Outreach & partnership strategy', 'Content design & copywriting', 'Stakeholder management'] },
  { g: 'Digital & Experience Design', c: 'bg-lilac text-ink', i: ['UX design', 'Figma', 'Miro', 'Notion'] },
  { g: 'Technology & AI', c: 'bg-ink text-sky', i: ['AI prompting and tools', 'Emerging technology strategy', 'MS Excel'] },
  { g: 'Visualisation & Storytelling', c: 'bg-paper text-ink', i: ['Visual storytelling', 'Data visualisation', 'Adobe Photoshop & Illustrator', 'Canva / Affinity'] },
]

export const projects = [
  {
    id: 'canva', no: '01', title: 'Canva: Design DNA', cats: ['Campaign Design', 'Brand Strategy', 'UX'],
    intro: 'A full-spectrum campaign for Canva built around one core insight: creators evolve when they experiment. Design DNA is a framework that helps users discover their design personality and explore beyond their comfort zone across digital, print and experiential touchpoints.',
    theme: { bg: '#5B3FD0', ink: '#FFFFFF', accent: '#7FD4EE', card: '#EDE6FF', font: 'font-display' },
    cover: img('canva', ['016']),
    role: EDIT,
    problem: 'Creativity often feels overwhelming when you don’t know your own style. Beginners gravitate toward what feels familiar and rarely explore outside their comfort zone. The challenge was to move beyond feature marketing and build something personal, social and genuinely useful for young creators, students, freelancers and early-stage entrepreneurs who want to design but may not have formal training.',
    approach: 'One idea, expressed everywhere the audience already is: an interactive mobile quiz for the digital journey, template-inspired social content, posters, billboards, photo frames and stairwell panels for outdoor, and experiential activations including a Canva Café pop-up, a print shop intervention and tray sheets in canteens.',
    outcome: 'A connected campaign system from first quiz screen to on-the-ground activation. Results and metrics: ' + EDIT,
    steps: ['Digital experience', 'Social media', 'Outdoor advertising', 'At scale: mockups', 'Experiential activations'],
    gallery: img('canva', ['016', '020', '015', '022', '017', '021', '012', '027', '018', '019', '029', '028']),
    links: [],
  },
  {
    id: 'zine', no: '02', title: 'Soundtracking Everyday Life', cats: ['Survey Design', 'Data Analysis', 'Data Visualisation', 'Strategic Reporting'],
    intro: 'A zine built around one theme, “In the Loop”: how people use music in daily life. It moves from survey and habit-collecting to sorting the data, making it visible, and pitching an idea.',
    theme: { bg: '#0E0E0E', ink: '#F4F4F0', accent: '#B6FF3B', card: '#1B1B1B', font: 'font-display' },
    cover: img('zine', ['051']),
    role: EDIT,
    problem: 'Most people don’t listen to music. They live with it. The project asks what hidden behavioural patterns sit inside everyday streaming, across ages, locations and activities.',
    approach: 'Collect real habits through a survey, sort responses by activity, mood and context, then turn the data into an editorial report with five deep insights and a visual that makes the patterns readable at a glance.',
    outcome: 'The report’s conclusion: music apps work best as context-responsive support systems, not entertainment libraries. It ends with a pitch called Ambient Mode. Exact figures are shown in the zine pages below.',
    steps: ['The theme', 'Collecting real habits', 'Sorting the data', 'What the data said', 'Making the data visible', 'The report', 'The pitch'],
    gallery: img('zine', ['051', '030', '031', '032', '033', '035', '036', '052', '037', '038', '040', '042']),
    links: [],
  },
  {
    id: 'bms', no: '03', title: 'BookMyShow PULSE', cats: ['Emerging Tech Strategy', 'Systems Thinking', 'Experience Design'],
    intro: 'A strategic proposal for turning BookMyShow from a ticketing platform into an entertainment ecosystem, using five emerging technologies that strengthen one another. Designed with Nishita Bajaj.',
    theme: { bg: '#120A0C', ink: '#FFFFFF', accent: '#F2203E', card: '#241418', font: 'font-body font-semibold' },
    cover: img('bms', ['053']),
    role: 'Co-designed with Nishita Bajaj (SDM A, EA 3). Add your specific contribution here.',
    problem: 'BookMyShow holds a dominant market position, but the relationship ends at the venue gate. The pitch names three challenges: a scalping crisis, zero post-event value, and a generic discovery experience.',
    approach: 'PULSE: AI as the intelligence layer, WebAR and AR for seat previews and live lyrics, blockchain for fan-verified ticketing, IoT for smart venues, and smart-city partnerships. The compounding system matters more than any single technology.',
    outcome: 'A phased roadmap (short term 2026, mid term 2027 to 29, long term 2032) and a flagship concept, PULSE STAGE: an annual industry event with an Experience Floor, Knowledge Stage, Builder Track and The Night Show.',
    steps: ['Challenge', 'Selected tech', 'User value', 'Business value', 'Roadmap', 'PULSE STAGE'],
    gallery: img('bms', ['canvas', '053', '054', '056', '058', '062', '064', '066', '068', '070', '072', '075', '077', '078']),
    links: [
      { label: 'Interactive version', href: 'https://bookmyshow-emergingtech-bmc.edgeone.app/' },
    ],
  },
  {
    id: 'gcf', no: '04', title: 'CCF × Katha', cats: ['Impact Strategy', 'Fundraising Systems', 'Donor UX & Operations'],
    intro: 'A complete fundraising and operations framework for the Centre for Contemporary Folklore: a live client project built to hand over and actually use. Presented by Team Katha, 2026.',
    theme: { bg: '#F6F1E7', ink: '#1F1A14', accent: '#B5472A', card: '#FFFFFF', font: 'font-serif' },
    cover: img('gcf', ['099']),
    role: 'Developed the Adopt-a-Story strategy; shaped the donor journey and contribution structure; created three operational SOPs, donor communication frameworks, email templates, partnership approaches, pitch materials and a tone of voice.',
    problem: 'India’s folk stories are disappearing. CCF had strong archival work and an established method but no donor system to fund it. Stated in the project: zero structured donor systems before this work.',
    approach: 'Research first, then build: desk research and benchmarking, stakeholder interviews, insight clustering, then design and prototyping. The key shift was from “donate to preserve culture” to “participate in preserving a story”, from charity to patronage.',
    outcome: 'Five tangible, hand-off-ready deliverables an incoming volunteer could pick up on day one, including SOPs, a donor journey, an Adopt-a-Story system and a strategy deck. The brief taught Team Katha to think, not just to produce.',
    steps: ['The problem', 'Our process', 'The strategic pivot', 'What we built', 'What we learned'],
    gallery: img('gcf', ['084', '085', '086', '087', '090', '091', '092', '093', '094', '095', '096', '097', '098', '107', '102', '104', '105']),
    links: [
      { label: 'Pitch video', href: 'https://go.screenpal.com/watch/cOfvlgnOsD6' },
      { label: 'Website', href: 'https://ccf-katha-isdi-2026-final-strategy.edgeone.app/' },
      { label: 'Mockup website', href: 'https://ccfadoptastory-mockuppage.tiiny.site/' },
      { label: 'Pitch deck', href: 'https://canva.link/rg1rqmm89r6g0tx' },
      { label: 'Strategy flipbook', href: 'https://heyzine.com/flip-book/8ce9cb5e68.html' },
      { label: 'Project folder', href: 'https://drive.google.com/drive/folders/1YHQD9-u3SchD2zXhGHLAkx60X2-A3A2Y' },
    ],
  },
]
