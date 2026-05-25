'use client'
import { useEffect, useRef, useState } from 'react'

const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·✦—∞'

interface Props {
  text:      string
  className?: string
  style?:    React.CSSProperties
  delay?:    number   // ms before start
  speed?:    number   // lower = faster (default 30ms tick)
}

export default function ScrambleText({ text, className, style, delay = 0, speed = 28 }: Props) {
  const [display, setDisplay] = useState(text)
  const elRef    = useRef<HTMLSpanElement>(null)
  const started  = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let iter = 0
          const t = setTimeout(() => {
            const id = setInterval(() => {
              setDisplay(
                text
                  .split('')
                  .map((ch, i) => {
                    if (ch === ' ') return ' '
                    if (i < iter)  return ch
                    return POOL[Math.floor(Math.random() * POOL.length)]
                  })
                  .join('')
              )
              iter += text.length / 22
              if (iter >= text.length) {
                setDisplay(text)
                clearInterval(id)
              }
            }, speed)
          }, delay)
          return () => clearTimeout(t)
        }
      },
      { threshold: 0.1 }
    )
    if (elRef.current) observer.observe(elRef.current)
    return () => observer.disconnect()
  }, [text, delay, speed])

  return (
    <span ref={elRef} className={className} style={style}>
      {display}
    </span>
  )
}
