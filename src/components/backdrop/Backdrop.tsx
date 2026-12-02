import { useEffect, useRef } from 'react'
import { PetalField } from './petals'
import './Backdrop.css'

/** Fixed, decorative scene behind the whole site: smoke, falling petals, vignette. */
export default function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    // A still frame has no build-up to watch, so it starts at full density.
    const field = new PetalField(canvas, { rampIn: !reduceMotion.matches })
    let frame = 0
    let last = 0

    const fit = () => {
      field.resize(window.innerWidth, window.innerHeight)
      if (reduceMotion.matches) field.draw()
    }

    const tick = (now: number) => {
      // Clamp so a backgrounded tab doesn't dump every petal at once on return.
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      field.step(dt)
      field.draw()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (reduceMotion.matches) field.draw()
      else frame = requestAnimationFrame(tick)
    }

    fit()
    start()
    window.addEventListener('resize', fit)
    reduceMotion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', fit)
      reduceMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__smoke backdrop__smoke--centre" />
      <div className="backdrop__smoke backdrop__smoke--ember" />
      <div className="backdrop__smoke backdrop__smoke--ash" />
      <canvas ref={canvasRef} className="backdrop__petals" />
      <div className="backdrop__vignette" />
    </div>
  )
}
