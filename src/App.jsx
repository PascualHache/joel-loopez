import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Bold } from './designs/Bold'
import { BoldEcstaticDance } from './designs/BoldEcstaticDance'
import { BoldMusic } from './designs/BoldMusic'
import { BoldStudio } from './designs/BoldStudio'
import { BoldLegal } from './designs/BoldLegal'
import { legalNotice, privacyPolicy } from './data/legal'
import { ComingSoon, isDev } from './components/ComingSoon'

/**
 * Subview links can carry a hash (`/#contact`), which the router does not
 * scroll to on its own; a plain page change starts at the top.
 */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

export default function App() {
  useScrollOnNavigate()

  // Until launch, visitors see the cover; set `isDev: true` in localStorage to see the site.
  if (!isDev()) return <ComingSoon />

  return (
    <Routes>
      <Route path="/" element={<Bold />} />
      {/* Subviews: the top nav lists only these; the home scrolls by anchors. */}
      <Route path="/music" element={<BoldMusic />} />
      <Route path="/the-studio" element={<BoldStudio />} />
      {/* Earlier URLs, now part of /music. */}
      <Route path="/music-service" element={<Navigate to="/music" replace />} />
      <Route path="/licensing" element={<Navigate to="/music#licensing" replace />} />
      <Route path="/ecstatic-dance" element={<BoldEcstaticDance />} />
      <Route path="/privacy" element={<BoldLegal doc={privacyPolicy} />} />
      <Route path="/legal" element={<BoldLegal doc={legalNotice} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
