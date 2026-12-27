import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Bold } from './designs/Bold'
import { BoldEcstaticDance } from './designs/BoldEcstaticDance'
import { BoldMusic } from './designs/BoldMusic'
import { BoldStudio } from './designs/BoldStudio'
import { BoldLegal } from './designs/BoldLegal'
import { legalNotice, privacyPolicy } from './data/legal'
import { meta } from './data/meta'
import { ComingSoon, isDev } from './components/ComingSoon'
import { LANGS, basePath, langOf, localize } from './lib/i18n'

/**
 * Subview links can carry a hash (`/#contact`), which the router does not
 * scroll to on its own; a plain page change starts at the top. Arriving on a
 * page jumps: a smooth scroll is cut short when ScrollTrigger measures it.
 */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  const seen = useRef(null)

  useEffect(() => {
    const arriving = seen.current !== pathname
    seen.current = pathname
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: arriving ? 'instant' : 'auto' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

/** Keeps <html lang>, the title and the description on the current page and language. */
function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const lang = langOf(pathname)
    const [title, description] = (meta[basePath(pathname)] ?? meta['/'])[lang]
    document.documentElement.lang = lang
    document.title = title
    document.querySelector('meta[name="description"]').content = description
  }, [pathname])
}

export default function App() {
  useScrollOnNavigate()
  usePageMeta()

  // Until launch, visitors see the cover; set `isDev: true` in localStorage to see the site.
  if (!isDev()) return <ComingSoon />

  return (
    <Routes>
      {LANGS.map((lang) => {
        const at = (path) => localize(path, lang)
        // Keyed by language: switching starts the page, and its motion, afresh.
        return (
          <Route key={lang}>
            <Route path={at('/')} element={<Bold key={lang} />} />
            {/* Subviews: the top nav lists only these; the home scrolls by anchors. */}
            <Route path={at('/music')} element={<BoldMusic key={lang} />} />
            <Route path={at('/the-studio')} element={<BoldStudio key={lang} />} />
            <Route path={at('/ecstatic-dance')} element={<BoldEcstaticDance key={lang} />} />
            <Route path={at('/privacy')} element={<BoldLegal key={`privacy-${lang}`} doc={privacyPolicy[lang]} />} />
            <Route path={at('/legal')} element={<BoldLegal key={`legal-${lang}`} doc={legalNotice[lang]} />} />
          </Route>
        )
      })}
      {/* Earlier URLs, now part of /music. */}
      <Route path="/music-service" element={<Navigate to="/music" replace />} />
      <Route path="/licensing" element={<Navigate to="/music#licensing" replace />} />
      <Route path="/es/*" element={<Navigate to="/es" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
