import ContactButton from '../components/ContactButton'
import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import { profile } from '../data/content'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function HeroSection() {
  return (
    <section id="top" className="relative flex h-screen min-h-[560px] flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20 flex justify-between px-6 pt-6 md:px-10 md:pt-8">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {l.label}
          </a>
        ))}
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[11.5vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[12vw] md:-mt-3 md:text-[12.4vw] lg:text-[12.6vw]"
        >
          <span className="sr-only">{profile.name}, {profile.role}. </span>
          <span aria-hidden="true">Hi, i&apos;m {profile.firstName}</span>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[170px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[230px] md:max-w-[280px]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
        >
          {profile.tagline}
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[210px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[250px] sm:translate-y-0 md:w-[300px] lg:w-[380px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
            <div
              className="overflow-hidden rounded-t-full sm:rounded-b-none"
              style={{
                background: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
                padding: '6px 6px 0',
                boxShadow: '0 30px 80px -20px rgba(182, 0, 168, 0.35)',
              }}
            >
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                className="block aspect-[4/5] w-full rounded-t-full object-cover object-top"
                draggable={false}
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>
    </section>
  )
}
