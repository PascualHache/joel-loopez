import { useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { clients, home, services, studioImage } from '../data/home'
import { contact, site, social } from '../data/site'
import { Glyph } from '../components/Glyph'
import { Logo } from '../components/Logo'
import { Plate } from '../components/Plate'
import { SoundLoop } from '../components/SoundLoop'
import { LANGS, basePath, localize, useCopy, useLang } from '../lib/i18n'
import { useReveals } from '../lib/motion'
import './Bold.css'

/** A headline split by hand: each line rises from behind its own edge (`data-reveal="lines"`). */
export function Lines({ of }) {
  return of.map((line) => (
    <span className="line" key={line}>
      <span>{line} </span>
    </span>
  ))
}

/** Shared by the home and every subview. */
export function BoldHeader() {
  const { pathname } = useLocation()
  const lang = useLang()
  const t = site[lang]

  return (
    <header className="bo__header">
      <Link to={localize('/', lang)} aria-label={t.home}>
        <Logo width={120} />
      </Link>
      <nav className="bo__nav" aria-label={t.navLabel}>
        {t.nav.map((item) => (
          <NavLink key={item.to} to={localize(item.to, lang)} end>
            {item.label}
          </NavLink>
        ))}
        <span className="bo__lang" role="group" aria-label={t.language}>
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
        <a className="bo__btnLight" href="#contact">
          {t.start}
        </a>
      </nav>
    </header>
  )
}

/**
 * The index of the three subviews. On the home it leads with Music; on a
 * subview it leads with — and marks as current — the one you are on.
 */
export function ServicePaths() {
  const lang = useLang()
  const path = basePath(useLocation().pathname)
  const list = services[lang]
  const here = list.some((service) => service.to === path)

  return (
    <nav className="bo__paths" aria-label={site[lang].servicesLabel}>
      {list.map((service, i) => {
        const current = service.to === path
        const lead = here ? current : i === 0
        return (
          <Link
            className="bo__path"
            key={service.to}
            data-lead={lead || undefined}
            aria-current={current ? 'page' : undefined}
            to={localize(service.to, lang)}
          >
            <Glyph name={service.glyph} size={96} flush draw delay={i * 0.15} className="bo__pathGlyph" />
            <span className="bo__pathKicker">{service.includes}</span>
            <span className="bo__pathTitle">{service.title} →</span>
            <span className="bo__pathBody">{service.body}</span>
          </Link>
        )
      })}
    </nav>
  )
}

/** The service index as a subview's closing section. */
export function ServicesSection() {
  const t = useCopy(site)
  return (
    <section className="bo__more container" aria-labelledby="services-title">
      <h2 className="bo__h2" id="services-title" data-reveal>
        {t.services}
      </h2>
      <ServicePaths />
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
          </div>
          <div className="bo__contactDetails">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <span className="bo__muted">{t.location}</span>
          </div>
        </div>

        <div className="bo__contactFoot">
          <span>Joel Loopez © {new Date().getFullYear()}</span>
          <span className="bo__contactLinks">
            {social.map((item) => (
              <a key={item.id} href={item.href}>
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
 * A subview's opening: a label and a light headline on the left, `aside` on
 * the right under the page's glyph. `lead` sits under the headline when the
 * right side is taken.
 */
export function SubHero({ label, title, lead, aside, glyph }) {
  return (
    <div className="bo__subHero">
      <div className="bo__subHeroMain">
        <p className="bo__subLabel">
          <span className="bo__subRule" aria-hidden="true" />
          {label}
        </p>
        <h1 className="bo__subH1" key={title} data-reveal="lines">
          <Lines of={[title]} />
        </h1>
        {lead}
      </div>
      {aside && (
        <div className="bo__subHeroAside">
          {glyph && <Glyph name={glyph} size={200} strokeWidth={2} flush draw boil className="bo__subGlyph" />}
          {aside}
        </div>
      )}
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
  useReveals(page)

  return (
    <div className="bo" ref={page}>
      <div className="bo__top bo__top--home" id="top">
        <SoundLoop className="bo__topLoop" />
        <div className="bo__topInner container">
          <BoldHeader />

          <h1 className="bo__h1" data-reveal="lines">
            <Lines of={t.title} />
          </h1>

          <div className="bo__topText">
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

      <div className="bo__services container" id="services">
        <ServicePaths />
      </div>

      <section className="bo__how container" aria-labelledby="how-title">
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
      </section>

      <section className="bo__dance" id="ecstatic-dance" data-mode="noche">
        <div className="bo__danceText">
          <span className="bo__danceKicker">{t.dance.kicker}</span>
          <h2 className="bo__h4" data-reveal="lines">
            <Lines of={t.dance.title} />
          </h2>
          <p className="bo__danceBody">{t.dance.body}</p>
          <div className="bo__subCtas">
            <a className="bo__btn" href="#contact">
              {t.dance.cta}
            </a>
            <Link className="bo__textLink" to={localize('/ecstatic-dance', lang)}>
              {t.dance.enter}
            </Link>
          </div>
        </div>
        <Plate drawing="dance" tone="noche" className="bo__dancePlate" />
      </section>

      <section className="bo__quotes container" data-reveal="group">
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
      </section>

      <section className="bo__studio" id="about">
        <div className="bo__studioText" data-reveal="group">
          <p className="bo__eyebrow">
            <span className="bo__rule" aria-hidden="true" />
            {t.about.label}
          </p>
          <h2 className="bo__h3">
            {t.about.title[0]}
            <br />
            {t.about.title[1]}
          </h2>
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

      <BoldContact />
    </div>
  )
}
