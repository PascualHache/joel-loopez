import { useId, useRef } from 'react'
import { useDrawn } from '../lib/motion'
import { GlyphShape, HandFilter } from './Glyph'
import './Plate.css'

/** Trees along a ground line: the Producción glyph, whose roots reach under it. [x, scale] */
const TREES = [
  [70, 4.4], [185, 6.6], [300, 3.6], [395, 5.2], [655, 4], [765, 7], [890, 4.8], [1000, 3.4], [1110, 6], [1225, 4.6],
]
const GROUND = 372

const DRAWINGS = {
  /** The studio among the trees, under the logo's loop. */
  forest: {
    viewBox: '0 0 1280 548',
    shapes: (
      <>
        <GlyphShape name="origin" transform="translate(528 170) scale(4.2)" />
        <path d={`M 0,${GROUND} ${'q 20,-9 40,0 t 40,0 '.repeat(16)}`} />
        {TREES.map(([x, s]) => (
          <GlyphShape key={x} name="production" transform={`translate(${x} ${GROUND - 8 * s}) scale(${s})`} />
        ))}
        <GlyphShape name="seed" transform={`translate(478 ${GROUND - 34}) scale(1.6)`} />
        <GlyphShape name="catalog" transform={`translate(582 ${GROUND - 48}) scale(1.8)`} />
      </>
    ),
  },
  /** The instrument wall: the whole alphabet, hung in rows. */
  wall: {
    viewBox: '0 0 400 500',
    shapes: [
      'custom-music', 'studio', 'listen',
      'production', 'origin', 'catalog',
      'together', 'seed', 'dance',
    ].map((name, i) => (
      <GlyphShape key={name} name={name} transform={`translate(${80 + (i % 3) * 120} ${95 + Math.floor(i / 3) * 155}) scale(1.45)`} />
    )),
  },
  /** Listening by the window: one glyph, cropped large. */
  listen: {
    viewBox: '0 0 1280 548',
    shapes: (
      <>
        <GlyphShape name="listen" transform="translate(640 274) scale(8.4)" />
        <path d="M 0,274 q 22,-60 44,0 t 44,0 t 44,0 t 44,0 t 44,0 t 44,0 t 44,0" />
        <path d="M 972,274 q 22,-60 44,0 t 44,0 t 44,0 t 44,0 t 44,0 t 44,0 t 44,0" />
      </>
    ),
  },
  /** The body letting go: the dance spiral, larger than its frame. */
  dance: {
    viewBox: '-32 -32 64 64',
    shapes: <GlyphShape name="dance" transform="scale(1.12)" />,
    turns: true,
  },
}

/**
 * A full-size drawing made of brand glyphs, standing where a photo will go.
 * `tone` is the ground: `musgo`, or `noche` inside a night band.
 */
export function Plate({ drawing, tone = 'musgo', className = '' }) {
  const id = `plate-${useId().replace(/:/g, '')}`
  const svg = useRef(null)
  const { viewBox, shapes, turns } = DRAWINGS[drawing]
  useDrawn(svg, { boil: !turns })
  const unit = Number(viewBox.split(' ')[2])

  return (
    <div className={`plate ${className}`.trim()} data-tone={tone} data-turns={turns || undefined} aria-hidden="true">
      <svg ref={svg} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" focusable="false">
        {!turns && <HandFilter id={id} scale={unit / 220} frequency={14 / unit} x="-5%" y="-5%" width="110%" height="110%" />}
        <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter={turns ? undefined : `url(#${id})`}>
          {shapes}
        </g>
      </svg>
    </div>
  )
}
