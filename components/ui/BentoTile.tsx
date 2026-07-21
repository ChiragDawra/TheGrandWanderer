'use client'
import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface BentoTileProps {
  children: ReactNode
  span?: 'sm' | 'md' | 'lg'
  accent?: string
  index?: number
  className?: string
  /** Use on light-background sections — flips the fill/border alpha so tiles stay visible. */
  light?: boolean
}

const SPAN_CLASSES: Record<NonNullable<BentoTileProps['span']>, string> = {
  sm: 'col-span-1 row-span-1',
  md: 'col-span-2 row-span-1',
  lg: 'col-span-2 row-span-2',
}

export default function BentoTile({ children, span = 'sm', accent = 'var(--amber)', index = 0, className, light = false }: BentoTileProps) {
  return (
    <motion.div
      className={cn('relative flex flex-col justify-between p-5 overflow-hidden', SPAN_CLASSES[span], className)}
      style={{
        background: light ? 'rgba(20,16,8,0.03)' : 'rgba(255,255,255,0.03)',
        border:     light ? '1px solid rgba(20,16,8,0.08)' : '1px solid rgba(255,255,255,0.06)',
        borderTop:  `2px solid ${accent}`,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
    >
      {children}
    </motion.div>
  )
}
