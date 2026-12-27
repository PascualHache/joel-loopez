import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Glyph } from '../components/Glyph'
import { bundle, euro, libraries, licensing, musicPacks, packDescEs, sfxPacks } from '../data/licensing'
import { useCopy, useLang } from '../lib/i18n'
import './MusicLicensing.css'

/** Diagonal "opens elsewhere" arrow; it nudges up-right on hover. */
function External({ size = 14 }) {
  return (
    <svg className="lc__ext" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  )
}

function LicensingPanel() {
  const t = useCopy(licensing)
  return (
    <>
      <ol className="lc__steps">
        {t.steps.map((step) => (
          <li key={step.title}>
            <h3 className="lc__stepTitle">{step.title}</h3>
            <p className="lc__small">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="bo__subCtas">
        <a className="bo__btnLight" href="#platforms">
          {t.seePlatforms}
        </a>
        <a className="bo__textLink" href="#contact">
          {t.custom}
        </a>
      </div>
    </>
  )
}

function PacksPanel() {
  const lang = useLang()
  const t = licensing[lang]
  return (
    <>
      <div className="lc__bundle">
        <div>
          <h3 className="lc__bundleTitle">{t.bundle.title}</h3>
          <p className="lc__small">{t.bundle.body}</p>
        </div>
        <p className="lc__bundlePrice">
          <span className="lc__bundleNow">{euro(bundle.price, lang)}</span>
          <span className="lc__small">
            <s>{euro(bundle.was, lang)}</s> {t.bundle.was}
          </span>
        </p>
        <a className="lc__bundleCta" href={bundle.href} target="_blank" rel="noreferrer">
          {t.bundle.cta} <External />
        </a>
      </div>
      <ul className="lc__packs">
        {musicPacks.map((pack) => (
          <li key={pack.href}>
            <a className="lc__pack" href={pack.href} target="_blank" rel="noreferrer">
              <img
                className="lc__cover"
                src={pack.cover.src}
                srcSet={pack.cover.srcSet}
                sizes="(max-width: 700px) 50vw, 190px"
                width="630"
                height="500"
                alt=""
                loading="lazy"
              />
              <span className="lc__name">{pack.name}</span>
              <span className="lc__small">{(lang === 'es' && packDescEs[pack.desc]) || pack.desc}</span>
              <span className="lc__price">
                {euro(pack.price, lang)} <External size={12} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

function SoundsPanel() {
  const lang = useLang()
  const t = licensing[lang]
  return (
    <ul className="lc__sounds">
      {sfxPacks.map((pack) => (
        <li key={pack.href}>
          <a className="lc__sound" href={pack.href} target="_blank" rel="noreferrer">
            <span className="lc__name">{pack.name}</span>
            <span className="lc__small">{pack.desc[lang]}</span>
            <span className="lc__price">{euro(pack.price, lang)}</span>
            <span className="lc__buyLink">
              {t.buy} <External size={12} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const PANELS = { licensing: LicensingPanel, packs: PacksPanel, sounds: SoundsPanel }

/**
 * Three ways to get ready-made music, all with the same structure. Only the
 * summary shows at first; a click opens one at a time. `#licensing`, `#packs`
 * and `#sounds` arrive with theirs open.
 */
export function MusicOptions() {
  const t = useCopy(licensing)
  const { hash, key } = useLocation()
  const [open, setOpen] = useState(null)

  useEffect(() => {
    const id = hash.slice(1)
    if (PANELS[id]) setOpen(id)
  }, [hash, key])

  return (
    <section className="sec" data-band id="options" aria-labelledby="lc-options">
      <div className="sec__inner container">
        <h2 className="bo__h2" id="lc-options">
          {t.title}
        </h2>
        <div className="lc__options">
          {t.options.map((option, i) => {
            const isOpen = open === option.id
            const Panel = PANELS[option.id]
            return [
              <button
                type="button"
                className="lc__option"
                key={option.id}
                id={option.id}
                aria-expanded={isOpen}
                aria-controls={`${option.id}-panel`}
                onClick={() => setOpen(isOpen ? null : option.id)}
              >
                <Glyph name={option.glyph} size={80} strokeWidth={2} flush draw delay={i * 0.15} className="lc__optionGlyph" />
                <span className="lc__optionTitle">
                  {option.title}
                  {option.adult && <span className="lc__badge">18+</span>}
                </span>
                <span className="lc__optionBody">{option.body}</span>
                <span className="lc__optionFoot">
                  <span className="lc__fact">{option.fact}</span>
                  <span className="lc__toggle">
                    {isOpen ? t.close : option.open}
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </span>
                </span>
              </button>,
              <div className="lc__panel" key={`${option.id}-panel`} id={`${option.id}-panel`} role="region" aria-labelledby={option.id} hidden={!isOpen}>
                {isOpen && <Panel />}
              </div>,
            ]
          })}
        </div>
      </div>
    </section>
  )
}

export function PackIncludes() {
  const t = useCopy(licensing)
  return (
    <section className="sec" aria-labelledby="lc-includes">
      <div className="sec__inner container">
        <h2 className="bo__h2" id="lc-includes" data-reveal>
          {t.includes}
        </h2>
        <div className="lc__features" data-reveal="group">
          {t.features.map((f) => (
            <div className="lc__feature" key={f.title}>
              <h3 className="lc__featureTitle">{f.title}</h3>
              <p className="lc__small">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Platforms() {
  const t = useCopy(licensing)
  return (
    <section className="sec" data-band id="platforms" aria-labelledby="lc-platforms">
      <div className="sec__inner container">
        <h2 className="bo__h2" id="lc-platforms" data-reveal>
          {t.platforms}
        </h2>
        <nav className="lc__platforms" aria-label={t.platformsLabel}>
          {libraries.map((lib) => (
            <a className="lc__platform" href={lib.href} key={lib.name} target="_blank" rel="noreferrer">
              {lib.name}
              <External />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
