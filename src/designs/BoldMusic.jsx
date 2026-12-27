import { useEffect, useRef, useState } from 'react'
import { brands, music, vimeoProfile, works } from '../data/music'
import { PlayIcon } from '../components/Icons'
import { Waveform } from '../components/Waveform'
import { useLang } from '../lib/i18n'
import { BoldContact, BoldSubpage, ServicesSection, SubHero } from './Bold'
import { MusicLicensing } from './MusicLicensing'
import './BoldMusic.css'

const playerSrc = (work) =>
  `https://player.vimeo.com/video/${work.id}?h=${work.hash}&autoplay=1&title=0&byline=0&portrait=0&dnt=1`

/** Subview: music — custom work to watch first, then everything ready to license. */
export function BoldMusic() {
  const lang = useLang()
  const t = music[lang]
  const metaOf = (work) => work.meta?.[lang] ?? work.meta
  const [active, setActive] = useState(null)
  const dialog = useRef(null)

  // The native dialog brings Esc, the backdrop and focus return for free.
  useEffect(() => {
    const el = dialog.current
    if (active && !el.open) el.showModal()
    if (!active && el.open) el.close()
  }, [active])

  const hero = (
    <SubHero
      glyph="custom-music"
      label={t.label}
      title={t.title}
      aside={
        <>
          <p className="bo__subLede">{t.body}</p>
          <div className="bo__subCtas">
            <a className="bo__btnLight" href="#contact">
              {t.start}
            </a>
            <a className="bo__textLink" href="#licensing">
              {t.license}
            </a>
          </div>
        </>
      }
    />
  )

  return (
    <BoldSubpage hero={hero}>
      <section className="ms__brands container" aria-labelledby="ms-brands">
        <h2 className="ms__label" id="ms-brands">
          {t.brandsLabel}
        </h2>
        <p className="ms__brandList">
          {brands.map((brand, i) => (
            <span key={brand}>
              {brand}
              <span className="ms__punct">
                {i === brands.length - 1 ? '.' : i === brands.length - 2 ? ` ${t.and}` : ','}
              </span>{' '}
            </span>
          ))}
        </p>
        <div className="ms__facts">
          {t.facts.map((fact) => (
            <p key={fact.join('')}>
              {fact.length === 3 ? (
                <>
                  {fact[0]}
                  <span className="ms__strong">{fact[1]}</span>
                  {fact[2]}
                </>
              ) : (
                fact[0]
              )}
            </p>
          ))}
        </div>
      </section>

      <section className="ms__work container" id="work" aria-labelledby="ms-work">
        <div className="ms__workHead">
          <h2 className="bo__h2" id="ms-work" data-reveal>
            {t.watch}
          </h2>
          <a className="bo__btn" href={vimeoProfile} target="_blank" rel="noreferrer">
            <PlayIcon size={12} /> {t.more}
          </a>
        </div>

        <div className="ms__videos">
          {works.map((work, i) => (
            <button
              type="button"
              className="ms__video wave-host"
              data-featured={i === 0 || undefined}
              key={work.id}
              onClick={() => setActive(work)}
              aria-label={[`${t.play} ${work.title}`, metaOf(work)].filter(Boolean).join(', ')}
            >
              <span className="ms__videoTop">
                <span className="ms__videoNum">{String(i + 1).padStart(2, '0')}</span>
                <span className="ms__videoPlay" aria-hidden="true">
                  <PlayIcon size={i === 0 ? 22 : 14} />
                </span>
              </span>
              <Waveform seed={work.id} />
              <span className="ms__videoMeta">
                <span className="ms__videoTitle">{work.title}</span>
                {work.meta && <span className="ms__videoSub">{metaOf(work)}</span>}
              </span>
            </button>
          ))}
        </div>
      </section>

      <MusicLicensing />

      <ServicesSection />

      <BoldContact />

      <dialog
        ref={dialog}
        className="ms__dialog"
        data-mode="noche"
        aria-labelledby="ms-player-title"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && setActive(null)}
      >
        {active && (
          <div className="ms__player">
            <div className="ms__playerHead">
              <div>
                <p className="ms__playerTitle" id="ms-player-title">
                  {active.title}
                </p>
                {active.meta && <p className="ms__playerMeta">{metaOf(active)}</p>}
              </div>
              <button
                type="button"
                className="ms__close"
                onClick={() => setActive(null)}
                aria-label={t.close}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" />
                </svg>
              </button>
            </div>
            <div className="ms__frame">
              <iframe
                src={playerSrc(active)}
                title={[active.title, metaOf(active)].filter(Boolean).join(' — ')}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <a
              className="ms__vimeoLink"
              href={`https://vimeo.com/${active.id}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.open} ↗
            </a>
          </div>
        )}
      </dialog>
    </BoldSubpage>
  )
}
