import { useEffect, useState, type CSSProperties } from 'react'

const COLORS = ['#E65A33', '#E8B23E', '#4A7B5C', '#6E93BC', '#AE7A9C', '#26211A']

interface Piece {
  left: number
  width: number
  height: number
  color: string
  dx: number
  rot: number
  delay: number
  duration: number
  round: boolean
}

export function Confetti({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<Piece[]>([])

  useEffect(() => {
    if (!trigger) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const next = Array.from({ length: 70 }, () => ({
      left: Math.random() * 100,
      width: 7 + Math.random() * 7,
      height: 9 + Math.random() * 9,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      dx: (Math.random() - 0.5) * 220,
      rot: (Math.random() - 0.5) * 720,
      delay: Math.random() * 0.35,
      duration: 1.8 + Math.random() * 1.2,
      round: Math.random() > 0.7,
    }))
    setPieces(next)
    const timer = window.setTimeout(() => setPieces([]), 3400)
    return () => window.clearTimeout(timer)
  }, [trigger])

  if (pieces.length === 0) return null

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece, index) => (
        <span
          key={index}
          style={
            {
              left: `${piece.left}%`,
              width: piece.width,
              height: piece.height,
              background: piece.color,
              '--dx': `${piece.dx}px`,
              '--rot': `${piece.rot}deg`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              borderRadius: piece.round ? '50%' : '2px',
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
