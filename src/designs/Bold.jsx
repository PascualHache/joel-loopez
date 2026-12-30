import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { clients, home, services, studioImage } from '../data/home'
import { featuredWorks } from '../data/music'
import { author, contact, site, social } from '../data/site'
import { ContactForm } from '../components/ContactForm'
import { Glyph } from '../components/Glyph'
import { CloseIcon, MenuIcon } from '../components/Icons'
import { Logo } from '../components/Logo'
import { SoundLoop } from '../components/SoundLoop'
import { Works } from '../components/Works'
import { LANGS, basePath, localize, useCopy, useLang } from '../lib/i18n'
import { useIntro, useReveals } from '../lib/motion'
import './Bold.css'

/** A headline split by hand: each line rises from behind its own edge (`data-reveal="lines"`). */
export function Lines({ of }) {
  return of.map((line) => (
    <span className="line" key={line}>
      <span>{line} </span>
    </span>
  ))
}

function LangSwitch() {
  const { pathname } = useLocation()
  const lang = useLang()

  return (
    <span className="bo__lang" role="group" aria-label={site[lang].language}>
      {LANGS.map((code) => (
        <Link
          key={code}
          to={localize(basePath(pathname), code)}
          lang={code}
          hrefLang={code}
          aria-label={code === 'es' ? 'Español' : 'English'}
          aria-current={code === lang || undefined}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </span>
  )
}

/**
 * Shared by the home and every subview. The bar is always one row: where the
 * links do not fit (same width as in Bold.css) they move to a full-screen menu.
 */
export function BoldHeader() {
  const lang = useLang()
  const t = site[lang]
  const menu = useRef(null)

  // Turning the phone can bring the links back: an open menu would trap the page.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 861px)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const logo = (
    <Link className="bo__logo" to={localize('/', lang)} aria-label={t.home}>
      <Logo width={120} />
    </Link>
  )
  const links = t.nav.map((item) => (
    <NavLink key={item.to} to={localize(item.to, lang)} end>
      {item.label}
    </NavLink>
  ))
  const start = (
    <a className="bo__btnLight" href="#contact" data-intro="after">
      {t.start}
    </a>
  )

  return (
    <header className="bo__header">
      {logo}
      <nav className="bo__nav" data-intro="after" aria-label={t.navLabel}>
        {links}
        <LangSwitch />
      </nav>
      {start}
      <button type="button" className="bo__menuBtn" data-intro="after" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>
        {t.menu}
        <MenuIcon />
      </button>

      {/* The native dialog brings Esc, the focus trap and focus return for free. */}
      <dialog
        ref={menu}
        className="bo__menu"
        aria-label={t.menu}
        onClick={(e) => e.target.closest('a') && menu.current.close()}
      >
        <div className="bo__menuInner container">
          <div className="bo__menuHead">
            {logo}
            <button type="button" className="bo__menuBtn" onClick={() => menu.current.close()}>
              {t.closeMenu}
              <CloseIcon />
            </button>
          </div>
          <nav className="bo__menuLinks" aria-label={t.navLabel}>
            {links}
          </nav>
          <div className="bo__menuFoot">
            {start}
            <LangSwitch />
          </div>
        </div>
      </dialog>
    </header>
  )
}

/**
 * The box with the three subviews, the same on every page. On a subview the
 * one you are on is filled in red and says so, and the other two are the way
 * out; on the home none is.
 */
export function ServicePaths() {
  const lang = useLang()
  const path = basePath(useLocation().pathname)
  const list = services[lang]

  return (
    <nav className="bo__paths" aria-label={site[lang].servicesLabel}>
      {list.map((service, i) => {
        const current = service.to === path
        const Cell = current ? 'div' : Link
        return (
          <Cell
            className="bo__path"
            key={service.to}
            {...(current ? { 'aria-current': 'page' } : { to: localize(service.to, lang) })}
          >
            <Glyph name={service.glyph} size={96} flush draw delay={i * 0.15} className="bo__pathGlyph" />
            <span className="bo__pathKicker">{current ? site[lang].here : service.includes}</span>
            <span className="bo__pathTitle">
              {service.title}
              {!current && ' →'}
            </span>
            <span className="bo__pathBody">{service.body}</span>
          </Cell>
        )
      })}
    </nav>
  )
}

/** The service box as a subview's closing section. */
export function ServicesSection() {
  const t = useCopy(site)
  return (
    <section className="sec" data-band aria-labelledby="services-title">
      <div className="sec__inner container">
        <h2 className="bo__h2" id="services-title" data-reveal>
          {t.services}
        </h2>
        <ServicePaths />
      </div>
    </section>
  )
}

/** The red contact block that closes the home and every subview, back on the loop. */
export function BoldContact() {
  const lang = useLang()
  const t = site[lang]

  return (
    <footer className="bo__contact" id="contact">
      <SoundLoop className="bo__contactLoop" />
      <div className="bo__contactInner container">
        <div className="bo__contactGrid">
          <div className="bo__contactLead">
            <h2 className="bo__h4" data-reveal="lines">
              <Lines of={t.contactTitle} />
            </h2>
            <p className="bo__contactNote">{t.contactNote}</p>
            <div className="bo__contactDetails">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <span className="bo__muted">{t.location}</span>
            </div>
          </div>
          <ContactForm />
        </div>

        <div className="bo__contactFoot">
          <span className="bo__contactSigned">
            <span>Joel Loopez © {new Date().getFullYear()}</span>
            <a className="bo__madeBy" href={author.href} target="_blank" rel="noopener">
              {t.madeBy} <span className="bo__madeByMark" aria-hidden="true" /> {author.name}
            </a>
          </span>
          <span className="bo__contactLinks">
            {social.map((item) => (
              <a key={item.id} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
            <Link to={localize('/privacy', lang)}>{t.privacy}</Link>
            <Link to={localize('/legal', lang)}>{t.legal}</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}

/**
 * A subview's opening: the page's name as a plain, loud title signed by its
 * glyph, a light tagline under it, and `aside` on the right. Short on purpose:
 * what the page offers has to show on the first screen.
 */
export function SubHero({ title, tagline, aside, glyph }) {
  return (
    <div className="bo__subHero">
      <div className="bo__subHeroMain">
        <div className="bo__subName">
          <h1 className="bo__subH1" data-reveal="lines">
            <Lines of={[title]} />
          </h1>
          {glyph && <Glyph name={glyph} size={120} strokeWidth={2} flush draw boil className="bo__subGlyph" />}
        </div>
        {tagline && <p className="bo__subTagline">{tagline}</p>}
      </div>
      {aside && <div className="bo__subHeroAside">{aside}</div>}
    </div>
  )
}

/** A subview: a slim red header band and the hero on the page ground, then the page. */
export function BoldSubpage({ hero, children }) {
  const page = useRef(null)
  useReveals(page)

  return (
    <div className="bo" ref={page}>
      <div className="bo__top">
        <div className="bo__subHead container">
          <BoldHeader />
        </div>
      </div>
      <div className="bo__subTop container">{hero}</div>
      {children}
    </div>
  )
}

export function Bold() {
  const lang = useLang()
  const t = home[lang]
  const page = useRef(null)
  const top = useRef(null)
  const intro = useIntro(top)
  useReveals(page)

  return (
    <div className="bo" ref={page}>
      <div className="bo__top bo__top--home" id="top" ref={top}>
        <div className="bo__topFlood" data-intro="flood">
          <SoundLoop className="bo__topLoop" />
        </div>
        <div className="bo__topInner container">
          <BoldHeader />

          <h1 className="bo__h1" data-reveal="lines" data-delay={intro ? 1.3 : undefined}>
            <Lines of={t.title} />
          </h1>

          <div className="bo__topText" data-intro="after">
            <p className="bo__lede">{t.lede}</p>
            <div className="bo__clients">
              <span className="bo__clientsLabel">{t.clientsLabel}</span>
              {clients.map((client) => (
                <img
                  className="bo__clientLogo"
                  key={client.name}
                  src={client.logo}
                  alt={client.name}
                  style={{ '--logo-scale': client.scale ?? 1 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sec" id="services">
        <div className="container">
          <ServicePaths />
        </div>
      </div>

      <section className="sec" data-band="noche" data-mode="noche" id="work" aria-labelledby="work-title">
        <div className="sec__inner container">
          <div className="bo__workHead">
            <div className="bo__workLead">
              <h2 className="bo__h2" id="work-title" data-reveal>
                {t.work.title}
              </h2>
              <p className="bo__tagline">{t.work.tagline}</p>
            </div>
            <Link className="bo__textLink" to={localize('/music#work', lang)}>
              {t.work.cta}
            </Link>
          </div>
          <Works items={featuredWorks} />
        </div>
      </section>

      <section className="sec" data-band="musgo" aria-labelledby="quotes-title">
        <div className="sec__inner container">
          <h2 className="bo__h2" id="quotes-title" data-reveal>
            {t.quotesTitle}
          </h2>
          <div className="bo__quotes" data-reveal="group">
            {t.quotes.map((quote) => (
              <blockquote className="bo__quoteCard" key={quote.name}>
                <span className="bo__quoteMark" aria-hidden="true">
                  “
                </span>
                <p className="bo__quoteText">{quote.text}</p>
                <footer className="bo__quoteWho">
                  <span className="bo__quoteName">{quote.name}</span>
                  <span className="bo__quoteRole">{quote.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bo__studio" id="about">
        <div className="bo__studioText" data-reveal="group">
          <h2 className="bo__h2">{t.about.title}</h2>
          <p className="bo__tagline">{t.about.tagline}</p>
          <p className="bo__studioBody">{t.about.body}</p>
          <div>
            <Link className="bo__textLink" to={localize('/the-studio', lang)}>
              {t.about.cta}
            </Link>
          </div>
        </div>
        <div className="bo__studioPhoto">
          <img src={studioImage} alt={t.about.imageAlt} loading="lazy" data-parallax />
        </div>
      </section>

      <section className="sec" data-band aria-labelledby="how-title">
        <div className="bo__how container">
          <h2 className="bo__h2" id="how-title" data-reveal>
            {t.values.title}
          </h2>
          <ul className="bo__values">
            {t.values.items.map((value, i) => (
              <li className="bo__value" key={value.title}>
                <Glyph name={value.glyph} size={168} strokeWidth={2} flush draw boil delay={i * 0.25} />
                <h3 className="bo__valueTitle">{value.title}</h3>
                <p className="bo__valueBody">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BoldContact />
    </div>
  )
}
