import { motion } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'

type Tag = 'div' | 'section' | 'p' | 'h1' | 'h2' | 'span' | 'nav' | 'img' | 'li'

type Props = {
  children?: ReactNode
  as?: Tag
  delay?: number
  duration?: number
  x?: number
  y?: number
  className?: string
  style?: CSSProperties
}

// motion.create() for dynamic element types, built once at module level.
// Cast to a single shape so any tag can be rendered with the same props.
const tags: Tag[] = ['div', 'section', 'p', 'h1', 'h2', 'span', 'nav', 'img', 'li']
const components = Object.fromEntries(tags.map((t) => [t, motion.create(t)])) as unknown as Record<Tag, typeof motion.div>

export default function FadeIn({ children, as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className, style }: Props) {
  const Component = components[as]
  return (
    <Component
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </Component>
  )
}
