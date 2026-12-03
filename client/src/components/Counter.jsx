import { useEffect, useRef, useState } from 'react'

// Compteur animé : "10K+" -> compte de 0 à 10 puis affiche "10K+"
export default function Counter({ value, duration = 1800, className = '' }) {
  const match = String(value).match(/^(\D*)(\d+)(.*)$/)
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!match) return
    const target = parseInt(match[2], 10)
    const el = ref.current
    let raf
    const run = () => {
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration)
        const eased = 1 - Math.pow(1 - p, 4)
        setN(Math.round(target * eased))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    if (!('IntersectionObserver' in window)) {
      setN(target)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        run()
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  if (!match) return <span className={className}>{value}</span>
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {match[1]}
      {n}
      {match[3]}
    </span>
  )
}
