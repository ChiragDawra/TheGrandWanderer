'use client'
import { motion } from 'framer-motion'
import { ease, duration } from '@/lib/motion/tokens'

interface SplitHeadlineProps {
  lines: [string, string]
  size?: string
  color?: string
  outlineColor?: string
  className?: string
  /** Animate on mount instead of on scroll-into-view — use for the hero, which is visible immediately. */
  eager?: boolean
  delay?: number
}

export default function SplitHeadline({
  lines,
  size = 'clamp(64px,12vw,160px)',
  color = 'var(--ink)',
  outlineColor,
  className,
  eager = false,
  delay = 0,
}: SplitHeadlineProps) {
  const [fillLine, outlineLine] = lines

  const motionProps = eager
    ? { initial: { y: '110%' }, animate: { y: 0 } }
    : { initial: { y: '100%' }, whileInView: { y: 0 }, viewport: { once: true } }

  return (
    <div className={className}>
      <div className="overflow-hidden mb-2">
        <motion.h2
          className="font-display font-bold leading-none"
          style={{ fontSize: size, color, letterSpacing: '-0.02em' }}
          {...motionProps}
          transition={{ delay, duration: duration.page, ease: ease.standard }}
        >
          {fillLine}
        </motion.h2>
      </div>
      <div className="overflow-hidden">
        <motion.h2
          className="font-display font-bold leading-none"
          style={{
            fontSize: size,
            WebkitTextStroke: `2px ${outlineColor ?? color}`,
            color: 'transparent',
            letterSpacing: '-0.02em',
          }}
          {...motionProps}
          transition={{ delay: delay + 0.12, duration: duration.page, ease: ease.standard }}
        >
          {outlineLine}
        </motion.h2>
      </div>
    </div>
  )
}
