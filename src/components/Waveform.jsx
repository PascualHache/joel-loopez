import './Waveform.css'

const BARS = 56

/** Fixed bars for each seed, so a track always looks like itself. */
function bars(seed) {
  let n = Number(seed) % 2147483647
  const next = () => (n = (n * 48271) % 2147483647) / 2147483647
  const a = 2 + next() * 4
  const b = next() * 6
  return Array.from({ length: BARS }, (_, i) => {
    const x = i / (BARS - 1)
    const phrase = 0.35 + 0.65 * Math.abs(Math.sin(x * a * Math.PI + b))
    return Math.max(0.06, Math.sin(x * Math.PI) ** 0.6 * phrase * (0.45 + next() * 0.55))
  })
}

/** A decorative waveform; it plays while its parent `.wave-host` is hovered or focused. */
export function Waveform({ seed }) {
  return (
    <span className="wave" aria-hidden="true">
      {bars(seed).map((h, i) => (
        <span key={i} style={{ '--h': h.toFixed(3), '--i': i }} />
      ))}
    </span>
  )
}
