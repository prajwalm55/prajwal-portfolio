import AnimatedText from '../components/AnimatedText'
import ContactButton from '../components/ContactButton'
import FadeIn from '../components/FadeIn'
import { about, freelance } from '../data/content'

// Glossy "3D" tech chips in the corners, in place of the template's stock objects.
const chips = [
  { label: 'React', className: 'top-[6%] left-[2%] sm:left-[4%] md:left-[7%]', delay: 0.1, x: -80, tilt: -12, tone: ['#61DAFB', '#1B6E8A'] },
  { label: 'Flutter', className: 'bottom-[10%] left-[3%] sm:left-[7%] md:left-[12%]', delay: 0.25, x: -80, tilt: 6, tone: ['#54C5F8', '#01579B'] },
  { label: 'Node.js', className: 'top-[6%] right-[2%] sm:right-[4%] md:right-[7%]', delay: 0.15, x: 80, tilt: 12, tone: ['#8CC84B', '#3C6E1F'] },
  { label: 'LangChain', className: 'bottom-[10%] right-[3%] sm:right-[7%] md:right-[12%]', delay: 0.3, x: 80, tilt: -6, tone: ['#E1A3FF', '#7621B0'] },
]

const figures = [
  { value: freelance.clients, label: 'clients' },
  { value: freelance.completedProjects, label: 'completed projects' },
  { value: freelance.ongoingProjects, label: 'ongoing projects' },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-5 py-28 sm:gap-20 sm:px-8 md:gap-24 md:px-10"
    >
      {chips.map((c) => (
        <FadeIn key={c.label} delay={c.delay} x={c.x} y={0} duration={0.9} className={`pointer-events-none absolute ${c.className}`}>
          <span
            aria-hidden="true"
            className="block rounded-[22px] px-4 py-3 text-base font-black uppercase tracking-tight text-white sm:px-6 sm:py-4 sm:text-xl md:rounded-[28px] md:px-8 md:py-5 md:text-3xl"
            style={{
              transform: `rotate(${c.tilt}deg)`,
              background: `linear-gradient(145deg, ${c.tone[0]} 0%, ${c.tone[1]} 100%)`,
              boxShadow: `inset 0 -6px 14px rgba(0,0,0,0.35), inset 0 6px 12px rgba(255,255,255,0.45), 0 24px 40px -12px ${c.tone[1]}`,
              textShadow: '0 2px 6px rgba(0,0,0,0.35)',
            }}
          >
            {c.label}
          </span>
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn
          as="h2"
          delay={0}
          y={40}
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          About me
        </FadeIn>
        <AnimatedText
          text={about}
          className="max-w-[600px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />
        <FadeIn as="div" delay={0.1} className="grid w-full max-w-[560px] grid-cols-3 border-y border-[#D7E2EA]/20">
          {figures.map((f, i) => (
            <p key={f.label} className={`flex flex-col items-center py-4 text-center ${i > 0 ? 'border-l border-[#D7E2EA]/20' : ''}`}>
              <span className="hero-heading text-4xl font-black leading-none sm:text-5xl">{f.value}</span>
              <span className="mt-2 text-xs font-light uppercase tracking-wider text-[#D7E2EA] sm:text-sm">{f.label}</span>
            </p>
          ))}
        </FadeIn>
      </div>

      <div className="relative z-10">
        <ContactButton />
      </div>
    </section>
  )
}
