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
              yPercent: 112,
              duration: 1.1,
              ease: 'expo.out',
              stagger: 0.1,
              clearProps: 'transform',
              scrollTrigger,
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
