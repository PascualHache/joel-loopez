import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

/** Everything that moves is wrapped in this query: without it, the page is simply complete. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/* Late images and the folding dance page change the height: keep the triggers in place. */
let height = 0
let timer
new ResizeObserver(() => {
  if (document.body.scrollHeight === height) return
  height = document.body.scrollHeight
  clearTimeout(timer)
  timer = setTimeout(() => ScrollTrigger.refresh(), 200)
}).observe(document.body)

/**
 * Scroll reveals for a whole page, declared in the markup:
 *   data-reveal            the block rises in
 *   data-reveal="lines"    each `.line` inside rises from behind its own edge
 *   data-reveal="group"    the children rise one after another
 *   data-reveal="photos"   each child, a frame with one photo, opens from its foot as the photo settles
 *   data-delay             seconds a `lines` block waits before it moves
 *   data-parallax          the block drifts slowly inside its cropped parent
 */
export function useReveals(scope, key) {
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          const scrollTrigger = { trigger: el, start: 'top 88%', once: true }
          if (el.dataset.reveal === 'lines') {
            gsap.from(el.querySelectorAll('.line > span'), {
              yPercent: 135, // past the line's padding, or the tallest letters peek out while it waits
              duration: 1.1,
              ease: 'expo.out',
              stagger: 0.1,
              delay: Number(el.dataset.delay) || 0,
              clearProps: 'transform',
              scrollTrigger,
            })
            return
          }
          if (el.dataset.reveal === 'photos') {
            ;[...el.children].forEach((frame, i) => {
              const img = frame.querySelector('img')
              const open = gsap
                .timeline({ paused: true, delay: i * 0.18 })
                .from(frame, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.out', clearProps: 'clipPath' }, 0)
                .from(img, { scale: 1.25, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, 0)
              // It waits for the photo, or it would open on an empty frame.
              const play = () => img.decode().catch(() => {}).then(() => open.play())
              // A closed frame may keep a lazy photo from loading: ask for it a screen or so ahead.
              ScrollTrigger.create({ trigger: frame, start: 'top 250%', once: true, onEnter: () => (img.loading = 'eager') })
              ScrollTrigger.create({ trigger: frame, start: 'top 88%', once: true, onEnter: play })
            })
            return
          }
          const group = el.dataset.reveal === 'group'
          gsap.from(group ? el.children : el, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: group ? 0.08 : 0,
            clearProps: 'transform,opacity',
            scrollTrigger,
          })
        })

        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })
    },
    { scope, dependencies: [key], revertOnUpdate: true },
  )
}

const INTRO_SEEN = 'introSeen'

/** Once per visit, and only for someone who lands on the top of the page. */
function wantsIntro() {
  if (window.location.hash || !window.matchMedia(MOTION_OK).matches) return false
  try {
    return !sessionStorage.getItem(INTRO_SEEN)
  } catch {
    return false
  }
}

/**
 * The home's entrance: the top starts in noche with only the logo lit, its O's
 * sound one after another, and the red is born from one of them and fills the
 * hero, the rings turning white as it passes. `[data-intro="flood"]` is the red, and
 * `[data-intro="after"]` what appears on it. Returns whether it plays.
 */
export function useIntro(scope) {
  const [plays] = useState(wantsIntro)

  useGSAP(
    () => {
      if (!plays) return
      sessionStorage.setItem(INTRO_SEEN, 'true')

      const top = scope.current
      const flood = top.querySelector('[data-intro="flood"]')
      const rings = [...top.querySelector('.logo').querySelectorAll('.logo__ring')]
      const box = flood.getBoundingClientRect()
      const ring = rings.at(-1).getBoundingClientRect()
      const x = ring.x + ring.width / 2 - box.x
      const y = ring.y + ring.height / 2 - box.y
      const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
      const circle = (r) => `circle(${r}px at ${x}px ${y}px)`

      gsap
        .timeline()
        .set(top, { backgroundColor: 'var(--noche)' })
        .set(rings, { stroke: 'var(--rojo-loopez)', transition: 'none' })
        .to(rings, { attr: { r: 74 }, duration: 0.21, ease: 'sine.inOut', stagger: 0.13, repeat: 1, yoyo: true }, 0.15)
        .fromTo(
          flood,
          { clipPath: circle(0) },
          { clipPath: circle(Math.ceil(reach)), duration: 1.3, ease: 'power2.inOut', clearProps: 'clipPath' },
          0.6,
        )
        .set(top, { clearProps: 'backgroundColor' })
        .to(rings, { stroke: '#fff', duration: 0.25, stagger: { each: 0.05, from: 'end' }, clearProps: 'stroke,transition' }, 0.72)
        .from('[data-intro="after"]', { opacity: 0, duration: 0.7, ease: 'power2.out', clearProps: 'opacity' }, 1.4)
    },
    { scope, dependencies: [] },
  )

  return plays
}

/**
 * Draws a glyph's strokes when it scrolls into view, its dots popping in last,
 * then lets the line "boil": the hand-drawn wobble changes a few times a
 * second, as in animation drawn frame by frame. It only runs on screen.
 */
export function useDrawn(ref, { draw = true, boil = false, delay = 0 } = {}) {
  useGSAP(
    () => {
      const svg = ref.current
      if (!svg || (!draw && !boil)) return
      gsap.matchMedia().add(MOTION_OK, () => {
        if (draw) {
          const dots = svg.querySelectorAll('[stroke="none"]')
          const strokes = [...svg.querySelectorAll('path, circle, ellipse')].filter((s) => s.getAttribute('stroke') !== 'none')
          const each = Math.min(0.14, 1.4 / strokes.length)
          const tl = gsap.timeline({ delay, scrollTrigger: { trigger: svg, start: 'top 90%', once: true } })
          tl.from(strokes, { drawSVG: '0%', duration: 1.5, ease: 'power2.inOut', stagger: each })
          if (dots.length) {
            tl.from(dots, { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)', stagger: 0.04 }, '-=0.5')
          }
        }
        if (!boil) return
        const noise = svg.querySelector('feTurbulence')
        if (!noise) return
        let frame = 0
        let interval
        const run = (on) => {
          clearInterval(interval)
          if (on) interval = setInterval(() => noise.setAttribute('seed', 7 + (++frame % 4)), 190)
        }
        ScrollTrigger.create({ trigger: svg, start: 'top bottom', end: 'bottom top', onToggle: (self) => run(self.isActive) })
        return () => run(false)
      })
    },
    { dependencies: [] },
  )
}

export { gsap, ScrollTrigger, useGSAP }
