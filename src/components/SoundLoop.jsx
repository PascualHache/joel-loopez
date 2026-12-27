import { useEffect, useRef } from 'react'
import { MOTION_OK } from '../lib/motion'
import './SoundLoop.css'

const TAU = Math.PI * 2
/** Rings from the inside out, as fractions of the outer radius. The heavy one is Origen, the logo's loop. */
const RINGS = [
  { r: 0.3, width: 1.5, alpha: 0.55 },
  { r: 0.44, width: 9, alpha: 1 },
  { r: 0.58, width: 1.5, alpha: 0.6 },
  { r: 0.7, width: 1.5, alpha: 0.45 },
  { r: 0.82, width: 1.5, alpha: 0.32 },
  { r: 0.94, width: 1.5, alpha: 0.2 },
]

/**
 * The logo's loop as a vibrating string: rings that carry a sound wave around
 * them. It hums on its own and swells when the pointer moves or the page
 * scrolls. It opens the home and closes every page. Drawn in `currentColor`.
 */
export function SoundLoop({ className = '' }) {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const still = !window.matchMedia(MOTION_OK).matches
    const color = getComputedStyle(el).color
    let size = 0
    let raf = 0
    let last = 0
    let time = 0
    let drawn = still ? 1 : 0
    let energy = 0.35
    let target = 0.35
    let lastScroll = window.scrollY

    function paint() {
      const c = size / 2
      ctx.clearRect(0, 0, size, size)
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      RINGS.forEach((ring, i) => {
        // Inner rings start first, so the loop seems to open outwards.
        const progress = Math.max(0, Math.min(1, drawn * 1.6 - i * 0.12))
        if (!progress) return
        const eased = 1 - (1 - progress) ** 3
        const amp = c * 0.045 * energy * (1 + i * 0.22)
        const waves = 9 + i * 2
        const steps = Math.ceil(260 * eased)
        ctx.globalAlpha = ring.alpha
        ctx.lineWidth = ring.width * Math.max(0.6, size / 640)
        ctx.beginPath()
        for (let s = 0; s <= steps; s++) {
          const a = (s / 260) * TAU
          // The wave gathers on one side and travels around the ring.
          const swell = (0.5 + 0.5 * Math.cos(a - time * 0.5 - i * 0.5)) ** 2
          const r = c * 0.98 * ring.r + Math.sin(a * waves + time * 2.4) * amp * swell
          const x = c + Math.cos(a - Math.PI / 2) * r
          const y = c + Math.sin(a - Math.PI / 2) * r
          if (s) ctx.lineTo(x, y)
          else ctx.moveTo(x, y)
        }
        ctx.stroke()
      })
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt * (0.7 + energy)
      drawn = Math.min(1, drawn + dt / 2)
      target += (0.35 - target) * dt * 1.4
      energy += (target - energy) * dt * 5
      paint()
      raf = requestAnimationFrame(frame)
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      size = el.clientWidth
      el.width = el.height = Math.round(size * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      paint()
    })
    resize.observe(el)
    if (still) return () => resize.disconnect()

    const push = (amount) => {
      target = Math.min(1.8, target + amount)
    }
    const onPointer = (e) => push(Math.min(0.12, Math.hypot(e.movementX, e.movementY) / 400))
    const onScroll = () => {
      push(Math.min(0.15, Math.abs(window.scrollY - lastScroll) / 900))
      lastScroll = window.scrollY
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (!entry.isIntersecting) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    })
    visible.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      visible.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <canvas ref={canvas} className={`loop ${className}`.trim()} aria-hidden="true" />
}
