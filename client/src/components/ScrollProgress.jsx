import { useEffect, useRef } from 'react'

// Fine barre de progression de lecture en haut de page
export default function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="fixed inset-x-0 top-0 z-[70] h-[2px]">
      <div ref={ref} className="h-full origin-left bg-gradient-to-r from-brand via-sky to-accent" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}
