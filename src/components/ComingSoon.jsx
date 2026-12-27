import { Logo } from './Logo'
import { contact, site, social } from '../data/site'
import { useCopy } from '../lib/i18n'
import './ComingSoon.css'

/**
 * The cover shown while the site is being built. To see the real site, set
 * `isDev` to `true` in localStorage (DevTools → Application → Local Storage,
 * or `localStorage.setItem('isDev', 'true')` in the console) and reload.
 */
export function isDev() {
  try {
    return localStorage.getItem('isDev') === 'true'
  } catch {
    return false
  }
}

export function ComingSoon() {
  const t = useCopy(site).cover
  return (
    <main className="cs">
      <div className="cs__rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="cs__inner container">
        <Logo width={140} />

        <div className="cs__body">
          <p className="cs__kicker">{t.kicker}</p>
          <h1 className="cs__h1">
            {t.title[0]}
            <br />
            {t.title[1]}
          </h1>
          <p className="cs__lede">
            {t.lede}
          </p>
          <a className="cs__btn" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>

        <nav className="cs__social" aria-label="Social">
          {social.map((item) => (
            <a key={item.id} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </main>
  )
}
