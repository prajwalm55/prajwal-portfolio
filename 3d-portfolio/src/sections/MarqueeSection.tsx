import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { marqueeRow1, marqueeRow2, type Tile } from '../data/content'

function TileView({ tile }: { tile: Tile }) {
  if (tile.kind === 'image') {
    return <img src={tile.src} alt={tile.alt} loading="lazy" className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover" />
  }
  return (
    <div
      role="img"
      aria-label={tile.alt}
      className="flex h-[270px] w-[420px] shrink-0 items-center justify-center gap-4 rounded-2xl"
      style={{ background: 'linear-gradient(160deg, #F7E6D3 0%, #E9B98E 100%)' }}
    >
      {tile.srcs.map((src) => (
        <img key={src} src={src} alt="" loading="lazy" className="h-[240px] w-auto rounded-xl object-contain shadow-lg" />
      ))}
    </div>
  )
}

function Row({ tiles, transform }: { tiles: Tile[]; transform: string }) {
  const tripled = [...tiles, ...tiles, ...tiles]
  return (
    <div className="flex w-max gap-3" style={{ transform, willChange: 'transform' }}>
      {tripled.map((tile, i) => (
        <div key={i} aria-hidden={i >= tiles.length ? true : undefined}>
          <TileView tile={tile} />
        </div>
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reduced])

  // Both rows start one set to the left so neither shows a gap at its edge.
  return (
    <section ref={ref} aria-label="Screens from my projects" className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <Row tiles={marqueeRow1} transform={`translateX(calc(${offset - 200}px - 33.333%))`} />
        <Row tiles={marqueeRow2} transform={`translateX(calc(${-(offset - 200)}px - 33.333%))`} />
      </div>
    </section>
  )
}
