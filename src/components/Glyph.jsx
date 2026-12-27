import { useId, useRef } from 'react'
import { useDrawn } from '../lib/motion'
import './Glyph.css'

/**
 * The brand glyphs: a small alphabet born from the logo's loop and the sounds
 * around the studio in La Floresta. Four base shapes (ring, wave, stem, dot)
 * combine into nine symbols, each standing for a value, a service or a moment.
 *
 * Drawn on a 64-unit grid centred on 0,0. Strokes stay `strokeWidth` px at any
 * size; a light displacement filter gives the line a hand-drawn wobble
 * (`hand={false}` for a clean geometric line). Colour comes from `currentColor`.
 *
 * These are sketches from the design exploration: the final strokes are meant
 * to be drawn by hand and swapped in here, keeping the same names.
 */
const DOT = { fill: 'currentColor', stroke: 'none' }

const GLYPHS = {
  /** Origen — everything starts and returns: the logo's loop. Keep it red. */
  origin: <circle r="22" />,

  /** Escucha — listening before composing. */
  listen: (
    <>
      <circle r="3.2" {...DOT} />
      <path d="M -10.4,-6 A 12 12 0 1 1 -10.4,6" />
      <path d="M -19,-11 A 22 22 0 1 1 -19,11" />
      <path d="M 15,-26 A 30 30 0 0 1 15,26" />
    </>
  ),

  /** Juntos — music made with you: two loops that cross. */
  together: (
    <>
      <circle cx="-9" r="16" />
      <circle cx="9" r="16" />
    </>
  ),

  /** Música a medida — a leaf whose vein is a sound wave. */
  'custom-music': (
    <>
      <path d="M -26,0 C -14,-20 14,-20 26,0 C 14,20 -14,20 -26,0 Z" />
      <path d="M -22,0 q 4,-7 8,0 t 8,0 t 8,0 t 8,0 t 8,0" />
      <path d="M 26,0 L 33,5" />
    </>
  ),

  /** Producción — giving an artist's music roots and structure. */
  production: (
    <>
      <circle cy="-25" r="3.4" {...DOT} />
      <path d="M 0,-18 C 2,-8 -2,0 0,8" />
      <path d="M 0,8 C -4,14 -12,17 -18,24" />
      <path d="M 0,8 C 2,15 0,20 1,27" />
      <path d="M 0,8 C 6,13 12,17 17,23" />
      <path d="M -26,8 L -10,8 M 10,8 L 26,8" />
    </>
  ),

  /** Catálogo — 300+ tracks that travel like dandelion seeds. */
  catalog: (
    <>
      <circle cx="-5" cy="-6" r="2.6" {...DOT} />
      <path d="M -5,-6 L -5,-20 M -5,-6 L 5,-16 M -5,-6 L 9,-6 M -5,-6 L 5,4 M -5,-6 L -15,4 M -5,-6 L -19,-6 M -5,-6 L -15,-16" />
      <path d="M 17,-20 L 21,-24 M 21,-10 L 26,-13" />
      <path d="M -5,-6 C -4,6 -2,16 -6,27" />
      {[
        [-5, -21],
        [6, -17],
        [10, -6],
        [-16, 5],
        [-20, -6],
        [-16, -17],
        [22, -25],
        [27, -14],
      ].map(([cx, cy]) => (
        <circle key={`${cx},${cy}`} cx={cx} cy={cy} r="1.8" {...DOT} />
      ))}
    </>
  ),

  /** El estudio — tree rings: the time that things done well need. */
  studio: (
    <>
      <ellipse rx="24" ry="21" transform="rotate(-8)" />
      <ellipse cx="1.5" cy="1" rx="16" ry="13.5" transform="rotate(6)" />
      <ellipse cx="2.5" cy="1.5" rx="8.5" ry="7" transform="rotate(-4)" />
      <circle cx="3" cy="2" r="2.2" {...DOT} />
    </>
  ),

  /** Ecstatic Dance — a ring that opens: the body letting go. */
  dance: (
    <path d="M -1,0 a 5,5 0 0 1 10,0 a 10,10 0 0 1 -20,0 a 15,15 0 0 1 30,0 a 20,20 0 0 1 -40,0 a 25,25 0 0 1 50,0" />
  ),

  /** Semilla — every project starts small: an idea and a conversation. */
  seed: (
    <>
      <ellipse cy="17" rx="9" ry="6" />
      <path d="M 0,11 C 0,0 -2,-10 2,-22" />
      <path d="M 1,-12 Q 14,-22 18,-10 Q 8,-6 1,-12 Z" />
      <path d="M 0,-3 Q -12,-11 -15,-2 Q -7,1 0,-3 Z" />
    </>
  ),
}

/** Where each drawing's ink starts, to hang it on a text margin (`flush`). */
const LEFT = {
  origin: -22,
  listen: -20,
  together: -25,
  'custom-music': -26,
  production: -26,
  catalog: -22,
  studio: -24,
  dance: -25,
  seed: -15,
}

export const GLYPH_NAMES = Object.keys(GLYPHS)

/** The wobble of a hand-drawn line, shared by the glyphs and the plates. */
export function HandFilter({ id, scale = 1.6, frequency = 0.06, ...region }) {
  return (
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%" {...region}>
      <feTurbulence type="fractalNoise" baseFrequency={frequency} numOctaves="2" seed="7" />
      <feDisplacementMap in="SourceGraphic" scale={scale} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  )
}

/** A glyph's bare strokes, to place several in one drawing (see Plate). */
export const GlyphShape = ({ name, ...props }) => <g {...props}>{GLYPHS[name]}</g>

/**
 * `<Glyph name="dance" size={20} />` — decorative by default; pass `title`
 * when the glyph stands on its own and needs a name. `draw` draws it in when
 * it scrolls into view; `boil` keeps its line alive afterwards, for large ones.
 * `flush` lines its ink up with the text below.
 */
export function Glyph({
  name,
  size = 24,
  strokeWidth = 1.5,
  hand = true,
  draw = false,
  boil = false,
  flush = false,
  delay = 0,
  title,
  className = '',
}) {
  const id = `glyph-${useId().replace(/:/g, '')}`
  const svg = useRef(null)
  useDrawn(svg, { draw, boil: boil && hand, delay })
  if (!GLYPHS[name]) return null

  return (
    <svg
      ref={svg}
      className={`glyph ${className}`.trim()}
      width={size}
      height={size}
      viewBox={`${flush ? LEFT[name] : -32} -32 64 64`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      {hand && <HandFilter id={id} />}
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={hand ? `url(#${id})` : undefined}
      >
        {GLYPHS[name]}
      </g>
    </svg>
  )
}
