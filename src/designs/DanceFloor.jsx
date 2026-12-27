import { useEffect, useRef } from 'react'
import { MOTION_OK } from '../lib/motion'

/**
 * The dance floor, drawn by hand on a canvas. The dancer is a body of strings:
 * each part is one unbroken line running back and forth, still until it wakes,
 * then vibrating and giving off waves in the rhythm of its own sound — feet the
 * kick, hips the off-beat bass, arms the hats, chest the slow pad, head the
 * arpeggio. The crowd is a forest of ferns: coiled while they wait, unrolling
 * as they join in.
 *
 * It only reads the sound engine's clock, to stay on its beat.
 */

const TAU = Math.PI * 2
const HEIGHT = 680
/** The figure's 300 × 600 box: centred, this far from the floor's bottom edge. */
const BOX = { width: 300, bottom: 656 }
const STEPS = 84

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v))
const frac = (v) => v - Math.floor(v)
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const css = (rgb, alpha = 1) => `rgb(${rgb.map(Math.round).join(' ')} / ${alpha})`

/** The palette as numbers, read from the tokens so there is one source for it. */
function readPalette(el) {
  const style = getComputedStyle(el)
  const read = (name) => {
    const hex = style.getPropertyValue(`--${name}`).trim().slice(1)
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  }
  const p = Object.fromEntries(['rojo-loopez', 'papel', 'musgo', 'ocre', 'piedra'].map((n) => [n, read(n)]))
  return {
    rest: p.piedra,
    zone: {
      cabeza: p.papel,
      brazos: p.ocre,
      pecho: p['rojo-loopez'],
      caderas: mix(p.ocre, p['rojo-loopez'], 0.45),
      pies: mix(p.papel, p.musgo, 0.7),
    },
    /** Ferns: each its own shade between a lit moss and ochre, a touch warmer as the energy rises. */
    fern: (tone, warmth) => mix(mix(p.musgo, p.papel, 0.24), p.ocre, clamp(tone * 1.1 - 0.12 + warmth * 0.12)),
  }
}

/** A smooth curve through the joints (Catmull–Rom), sampled with its normals. */
function curve(joints) {
  const at = (i) => joints[clamp(i, 0, joints.length - 1)]
  const spans = joints.length - 1
  const points = []
  for (let s = 0; s <= STEPS; s++) {
    const u = (s / STEPS) * spans
    const i = Math.min(spans - 1, Math.floor(u))
    const t = u - i
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const f = (k) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)
    points.push([f(0), f(1)])
  }
  return points.map((p, i) => {
    const [x0, y0] = points[Math.max(0, i - 1)]
    const [x1, y1] = points[Math.min(STEPS, i + 1)]
    const len = Math.hypot(x1 - x0, y1 - y0) || 1
    return [...p, -(y1 - y0) / len, (x1 - x0) / len]
  })
}

export function DanceFloor({ crowd, awake, bpm, energy, dancing, audio }) {
  const canvas = useRef(null)
  const live = useRef(null)
  const repaint = useRef(null)
  live.current = { awake, bpm, energy, dancing }

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const still = !window.matchMedia(MOTION_OK).matches
    const palette = readPalette(el)
    const level = { cabeza: 0, brazos: 0, pecho: 0, caderas: 0, pies: 0 }
    const open = crowd.map(() => 0)
    let width = 0
    let raf = 0
    let last = 0
    let time = 0
    let beat = 0
    let groove = 0
    /** The hand's tremor: redrawn a few times a second, like the glyphs. */
    let hand = 0

    const tremor = (seed) => (Math.sin(seed * 0.83 + hand * 4.1) + Math.sin(seed * 0.31 + hand * 2.3)) * 0.55

    function line(points, color, alpha, lineWidth) {
      ctx.strokeStyle = css(color, alpha)
      ctx.lineWidth = lineWidth
      ctx.beginPath()
      // A null lifts the pen.
      points.forEach((p, i) => p && (points[i - 1] ? ctx.lineTo(...p) : ctx.moveTo(...p)))
      ctx.stroke()
    }

    /**
     * One stroke that runs up and down a limb `count` times, fanning out by
     * `breadth(t)`. `seam` is the end (0 or 1) where the strands run on into the
     * next part, so the pen lifts instead of turning back.
     */
    function strings(joints, count, breadth, zone, seam) {
      const lv = level[zone]
      const spine = curve(joints)
      const length = joints.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - joints[i - 1][0], p[1] - joints[i - 1][1]) : 0), 0)
      const path = []
      for (let k = 0; k < count; k++) {
        const side = count > 1 ? (k / (count - 1)) * 2 - 1 : 0
        for (let n = 0; n <= STEPS; n++) {
          const i = k % 2 ? STEPS - n : n
          const t = i / STEPS
          const [x, y, nx, ny] = spine[i]
          const hum = Math.sin(t * TAU * 3 + beat * TAU + k * 1.7) * Math.sin(t * Math.PI) * (zone === 'pies' ? 5 : 3.4) * lv
          const off = side * breadth(t) + hum + tremor(k * 31 + (t * length) / 9)
          path.push([x + nx * off, y + ny * off])
        }
        if (seam === (k % 2 ? 0 : 1)) path.push(null)
      }
      line(path, mix(palette.rest, palette.zone[zone], lv), 0.5 + 0.5 * lv, 1.7 + (zone === 'pecho' ? 1.7 : 0.9) * lv)
    }

    /** A wave given off by a sound: a loose ring that grows and fades. `age` runs 0–1. */
    function wave(x, y, r, age, zone, { flat = 1, strength = 0.6, ripple = 0.03 } = {}) {
      const alpha = level[zone] * strength * Math.sin(Math.PI * Math.min(1, age * 1.15 + 0.12)) * (1 - age)
      if (alpha < 0.01) return
      const ring = []
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * TAU
        const rr = r * (1 + Math.sin(a * 9 + time * 2) * ripple)
        ring.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * flat])
      }
      line(ring, palette.zone[zone], alpha, 1.6)
    }

    /** A fern: a stem that curls into the dance spiral, tight at rest and open when it dances. */
    function fern(d, i) {
      const o = open[i]
      // Narrow floors get smaller ferns, so the dancer keeps some air.
      const size = (d.h + d.head * 1.6) * clamp(width / 800, 0.68, 1)
      const turn = i % 2 ? 1 : -1
      const breath = Math.sin(time * 0.9 + d.phase * TAU) * 0.035
      const sway = breath + Math.sin(beat * Math.PI + d.phase * 1.6) * (0.07 + 0.3 * groove) * o
      const coils = 2.4 - 0.55 * o
      const bend = 5 - 1.5 * o
      let x = (d.left / 100) * width
      let y = HEIGHT - d.bottom + Math.abs(Math.sin(beat * Math.PI)) * -7 * groove * o
      const path = [[x, y]]
      const color = mix(palette.rest, palette.fern(d.tone, groove), o)
      const alpha = d.op * (0.3 + 0.65 * o)
      const weight = d.head / 24
      const n = 90
      for (let s = 1; s <= n; s++) {
        const t = s / n
        const heading = -Math.PI / 2 + sway * (0.3 + t) - turn * 0.22 * o * Math.sin(t * Math.PI) + turn * coils * TAU * t ** bend
        const step = (size * (1.45 + 0.75 * o) * (1 - t ** 1.5 * 0.8)) / (n * 0.68)
        x += Math.cos(heading) * step
        y += Math.sin(heading) * step
        path.push([x + tremor(i * 40 + s) * 0.5, y])
        // Leaflets, in pairs, unfold along the stem as the fern opens.
        if (s % 7 === 0 && t > 0.12 && t < 0.66 && o > 0.02) {
          const leaf = size * 0.24 * o * Math.sin(((t - 0.06) / 0.66) * Math.PI)
          for (const side of [-1, 1]) {
            const a = heading + side * (1.05 + 0.12 * Math.sin(beat * Math.PI + s))
            line([[x, y], [x + Math.cos(a) * leaf * 0.6, y + Math.sin(a) * leaf * 0.6], [x + Math.cos(a - side * 0.3) * leaf, y + Math.sin(a - side * 0.3) * leaf]], color, alpha * 0.8, 0.9 + weight * 0.8)
          }
        }
      }
      line(path, color, alpha, 1.3 + weight * (0.7 + 0.9 * o))
    }

    function dancer() {
      ctx.save()
      ctx.translate(width / 2 - BOX.width / 2, BOX.bottom - 600)
      const { cabeza, brazos, pecho, caderas, pies } = level
      const sway = Math.sin(beat * Math.PI)
      const drift = Math.sin(time * 0.8)
      // The legs go along a little with whatever is playing, and let go once the feet wake.
      const loose = pies + 0.3 * groove * (1 - pies)
      const drop = (0.5 + 0.5 * Math.cos(beat * TAU)) * (1 + 3 * groove + 13 * pies)

      const hip = [148 + drift * 2 + sway * (3 * groove + 20 * caderas + 11 * pies), 296 + drop]
      const chest = [150 - drift - sway * (3 * groove + 9 * pecho), 160 + drop * 0.8 - pecho * 4]
      const neck = [chest[0] + 3, chest[1] - 34]
      const head = [chest[0] + 8 + Math.sin(beat * Math.PI + 0.7) * (3 * groove + 11 * cabeza), chest[1] - 86]
      const reach = Math.sin(beat * Math.PI + 1.1) * (2 + 24 * brazos)
      const flick = Math.sin(beat * TAU) * 9 * brazos
      const handL = [84 + drift * 3 + reach, 34 - flick]
      const handR = [270 + drift * 3 + reach * 0.8, 116 + flick + reach * 0.5]
      // One foot leaves the floor on each beat and lands with the next kick; the knees swing in and out.
      const stepL = Math.max(0, sway) * loose
      const stepR = Math.max(0, -sway) * loose
      const swing = Math.sin(beat * TAU + 0.6) * 10 * loose
      const flex = drop * 1.1

      // Waves first, behind the body. Each follows its layer of the music.
      for (const i of [0, 1, 2]) {
        const slow = frac(beat / 8 + i / 3)
        wave(chest[0], chest[1] + 24, 50 + slow * 300, slow, 'pecho', { strength: 0.85, ripple: 0.045 })
      }
      for (const i of [0, 1]) {
        const kick = (frac(beat) + i) / 2
        wave(172, 560, 46 + kick * 230, kick, 'pies', { flat: 0.17, strength: 0.9, ripple: 0.015 })
        const bass = (frac(beat + 0.5) + i) / 2
        wave(hip[0], hip[1], 44 + bass * 120, bass, 'caderas', { flat: 0.6, strength: 0.8 })
        const hat = (frac(beat * 2) + i) / 2
        wave(handL[0], handL[1], 8 + hat * 40, hat, 'brazos', { strength: 0.9 })
        wave(handR[0], handR[1], 8 + hat * 40, hat, 'brazos', { strength: 0.9 })
      }
      // The arpeggio leaves the head as strokes of melody: loose lines that flow outwards and dissolve.
      ctx.lineCap = 'butt'
      for (let i = 0; i < 6 && cabeza > 0.01; i++) {
        const age = frac(beat / 8 + i * 0.382)
        const aim = -Math.PI / 2 + (i - 2.5) * 0.46
        const stroke = []
        for (let n = 0; n <= 48; n++) {
          const u = age * 0.45 + (n / 48) * 0.75
          const far = 37 + u * 88
          const wander = Math.sin(u * 8.5 + i * 2.1 - beat * 1.2) * (1 + u * 13)
          stroke.push([
            head[0] + Math.cos(aim) * far - Math.sin(aim) * wander,
            head[1] + Math.sin(aim) * far + Math.cos(aim) * wander,
          ])
        }
        // Drawn in short pieces so both ends of the stroke fade out.
        for (let n = 0; n < 48; n += 2) {
          const body = Math.sin(((n + 1) / 48) * Math.PI)
          line(stroke.slice(n, n + 3), palette.zone.cabeza, cabeza * body * Math.sin(Math.PI * age) * 0.8, 0.8 + body * 1.4)
        }
      }
      ctx.lineCap = 'round'

      // Legs, in one line from toe to toe; then the torso, the arms from hand to hand, the head.
      const crotch = [hip[0], hip[1] + 30]
      strings(
        [
          [78 + drift + stepL * 20, 562 - stepL * 50], [108 + stepL * 22, 546 - stepL * 72],
          [100 - flex + swing - stepL * 34, 434 - stepL * 58], [hip[0] - 20, hip[1] + 44],
          crotch,
          [hip[0] + 20, hip[1] + 44], [202 + flex + swing + stepR * 34, 428 - stepR * 58],
          [226 - stepR * 22, 540 - stepR * 72], [260 + drift - stepR * 20, 556 - stepR * 50],
        ],
        5,
        (t) => 3 + 14 * Math.abs(Math.sin(t * TAU)) ** 0.7,
        'pies',
      )
      // Chest and hips share their strands and their breadth at the waist, so the lines run on.
      const waist = [(hip[0] + chest[0]) / 2, 238 + drop]
      const WAIST = 17
      const smooth = (t) => t * t * (3 - 2 * t)
      strings([waist, [hip[0], hip[1] - 6], [hip[0], hip[1] + 42]], 9, (t) => (t < 0.55 ? WAIST + 16 * smooth(t / 0.55) : 33 - 19 * smooth((t - 0.55) / 0.45)), 'caderas', 0)
      const breath = 3 * pecho * Math.sin((beat / 4) * TAU)
      strings([neck, [chest[0], chest[1] + 8], waist], 9, (t) => (t < 0.32 ? 7 + (25 + breath) * smooth(t / 0.32) : WAIST + (15 + breath) * (1 - smooth((t - 0.32) / 0.68))), 'pecho', 1)
      strings(
        [
          handL, [66 + reach * 0.4, 104 + drop * 0.5], [chest[0] - 33, chest[1] - 6],
          [chest[0], chest[1] - 14],
          [chest[0] + 33, chest[1] - 6], [226 + reach * 0.3, 192 + drop * 0.5], handR,
        ],
        5,
        (t) => 2 + 9 * Math.abs(Math.sin(t * TAU)) ** 0.7,
        'brazos',
      )
      // The neck runs on into the brand's loop, wound in one line from the outside in.
      const loop = [[neck[0], neck[1] + 2]]
      for (let i = 0; i <= 150; i++) {
        const t = i / 150
        const a = Math.PI / 2 + t * TAU * 3
        const r = 34 - 22 * t ** 1.6 + Math.sin(a * 7 + beat * TAU) * 2 * cabeza + tremor(i) * 0.6
        loop.push([head[0] + Math.cos(a) * r * 0.92, head[1] + Math.sin(a) * r])
      }
      line(loop, mix(palette.rest, palette.zone.cabeza, cabeza), 0.5 + 0.5 * cabeza, 1.7 + 0.9 * cabeza)
      ctx.restore()
    }

    function paint() {
      ctx.clearRect(0, 0, width, HEIGHT)
      crowd.forEach(fern)
      dancer()
    }

    /** Moves everything `rate` of the way (0–1) to where the visitor has set it. */
    function settle(rate) {
      const now = live.current
      for (const id in level) level[id] += ((now.awake[id] ? 1 : 0) - level[id]) * rate
      groove += (now.energy - groove) * rate
      // The nearest unroll first; the last to join take a little longer.
      crowd.forEach((d, i) => {
        open[i] += ((d.rank < now.dancing ? 1 : 0) - open[i]) * Math.min(1, rate * (1 - 0.65 * (d.rank / crowd.length)))
      })
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt
      hand = Math.floor(time * 6)
      beat += (dt * live.current.bpm) / 60
      // Ease onto the sequencer's own position in the bar, so the feet land with the kick.
      const engine = audio.current
      if (engine?.ac?.state === 'running') {
        const heard = engine.step / 4 - ((engine.nextTime - engine.ac.currentTime) * live.current.bpm) / 60
        const gap = ((((heard - beat + 2) % 4) + 4) % 4) - 2
        beat += gap * Math.min(1, dt * 6)
      }
      settle(1 - Math.exp(-dt * 4.5))
      paint()
      raf = requestAnimationFrame(frame)
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      width = el.clientWidth
      el.width = Math.round(width * ratio)
      el.height = Math.round(HEIGHT * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.lineCap = ctx.lineJoin = 'round'
      paint()
    })
    resize.observe(el)

    // Without motion each change is simply drawn, mid-gesture.
    repaint.current = still
      ? () => {
          beat = 0.35
          crowd.forEach((d, i) => (open[i] = d.rank < live.current.dancing ? 1 : 0))
          settle(1)
          crowd.forEach((d, i) => (open[i] = d.rank < live.current.dancing ? 1 : 0))
          paint()
        }
      : null
    if (still) {
      repaint.current()
      return () => resize.disconnect()
    }

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (!entry.isIntersecting) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    })
    visible.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      visible.disconnect()
      resize.disconnect()
    }
  }, [crowd, audio])

  useEffect(() => {
    repaint.current?.()
  }, [awake, energy, dancing])

  return <canvas ref={canvas} className="ec__canvas" aria-hidden="true" />
}
