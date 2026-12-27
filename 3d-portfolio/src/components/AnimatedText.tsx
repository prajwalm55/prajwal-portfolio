import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useMemo, useRef, type CSSProperties } from 'react'

type Props = { text: string; className?: string; style?: CSSProperties }

function Char({ char, progress, range }: { char: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="relative">
      {/* invisible placeholder reserves the glyph's space */}
      <span className="invisible">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  )
}

/** Character-by-character opacity reveal driven by the paragraph's scroll progress. */
export default function AnimatedText({ text, className, style }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  const total = text.length
  // Each character's global index sets its slice of the scroll progress.
  const words = useMemo(() => {
    let index = 0
    return text.split(' ').map((word) => {
      const chars = word.split('').map((char) => ({ char, i: index++ }))
      index++ // the space
      return chars
    })
  }, [text])

  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      {words.map((chars, w) => (
        // keep each word together so lines only break between words
        <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
          {chars.map(({ char, i }) => (
            <Char key={i} char={char} progress={scrollYProgress} range={[i / total, (i + 1) / total]} />
          ))}
          {w < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </p>
  )
}
