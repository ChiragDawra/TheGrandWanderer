'use client'
import { motion, useScroll } from 'framer-motion'

/*
  Reading progress.

  Was a raw unthrottled scroll listener calling setState on every
  event — a React re-render per scroll frame. `useScroll` returns a
  motion value instead, which drives the transform off-render, and it
  reads from the same source as every chapter's useSceneProgress.

  Animates scaleX rather than width so it stays on the compositor.
*/
export default function ProgressBar() {
  const { scrollYProgress } = useScroll()

  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-accent to-accent-rule"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  )
}
