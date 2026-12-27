import { brands, music, vimeoProfile, works } from '../data/music'
import { PlayIcon } from '../components/Icons'
import { Works } from '../components/Works'
import { useLang } from '../lib/i18n'
import { BoldContact, BoldSubpage, ServicesSection, SubHero } from './Bold'
import { MusicOptions } from './MusicLicensing'
import './BoldMusic.css'

/** Subview: music — in the order of its tagline: made for you (the custom work), then ready to use (three options). */
export function BoldMusic() {
  const lang = useLang()
  const t = music[lang]

  const hero = (
    <SubHero
      glyph="custom-music"
      title={t.title}
      tagline={t.tagline}
      aside={
        <>
          <p className="bo__subLede">{t.body}</p>
          <div className="bo__subCtas">
            <a className="bo__btnLight" href="#contact" data-topic="project">
              {t.start}
            </a>
            <a className="bo__textLink" href="#options">
              {t.ready}
            </a>
          </div>
        </>
      }
    />
  )

  return (
    <BoldSubpage hero={hero}>
      <section className="sec" data-band="noche" data-mode="noche" id="work" aria-labelledby="ms-work">
        <div className="sec__inner container">
          <div className="ms__workHead">
            <div className="ms__workLead">
              <h2 className="bo__h2" id="ms-work" data-reveal>
                {t.work}
              </h2>
              <p className="bo__tagline">
                {t.brandsLabel} {brands.slice(0, -1).join(', ')} {t.and} {brands.at(-1)}.
              </p>
            </div>
            <a className="bo__btn" href={vimeoProfile} target="_blank" rel="noreferrer">
              <PlayIcon size={12} /> {t.more}
            </a>
          </div>

          <Works items={works} />
          <div className="ms__facts">
            {t.facts.map((fact) => (
              <p key={fact}>{fact}</p>
            ))}
          </div>
        </div>
      </section>

      <MusicOptions />

      <ServicesSection />

      <BoldContact />
    </BoldSubpage>
  )
}
