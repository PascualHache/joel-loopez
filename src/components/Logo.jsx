import { useId } from 'react'
import './Logo.css'

/** The three O's, measured on the 865 × 340 artwork: rings 156 wide, 27 thick. */
const RINGS = [
  [376.5, 78.5],
  [192, 261],
  [376.5, 261],
]

/**
 * "JOEL LOOPEZ" wordmark — the O's are the red rings. The letters come from the
 * artwork and the rings are drawn on top, so that they can move on their own.
 *
 * `negative` (white letters) is the version meant for dark backgrounds.
 */
export function Logo({ width = 150, negative = true }) {
  const mask = useId()
  return (
    <svg
      className="logo"
      viewBox="0 0 865 340"
      width={width}
      height={Math.round((width * 340) / 865)}
      role="img"
      aria-label="Joel Loopez"
    >
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="865" height="340">
        <rect width="865" height="340" fill="#fff" />
        {RINGS.map(([cx, cy]) => (
          <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="81" />
        ))}
      </mask>
      <image
        href={negative ? '/assets/logo/JOELLOPEZNEGATIVO.png' : '/assets/logo/JOELLOGOBI.png'}
        width="865"
        height="340"
        mask={`url(#${mask})`}
      />
      {RINGS.map(([cx, cy]) => (
        <circle className="logo__ring" key={`${cx} ${cy}`} cx={cx} cy={cy} r="64.5" />
      ))}
    </svg>
  )
}
