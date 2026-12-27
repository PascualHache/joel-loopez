import { studio } from '../data/studio'
import { Glyph } from '../components/Glyph'
import { Plate } from '../components/Plate'
import { useCopy } from '../lib/i18n'
import { BoldContact, BoldSubpage, ServicesSection, SubHero } from './Bold'
import './BoldMusic.css'
import './BoldStudio.css'

/** Subview: the studio in La Floresta, home to production for artists and mentorship. */
export function BoldStudio() {
  const t = useCopy(studio)
  const [production, mentorship] = t.offers

  const hero = (
    <SubHero
      glyph="studio"
      label={t.label}
      title={t.title}
      aside={
        <>
          <p className="bo__subLede">{t.body}</p>
          <div className="bo__subCtas">
            <a className="bo__btnLight" href={`#${production.id}`}>
              {production.title}
            </a>
            <a className="bo__textLink" href={`#${mentorship.id}`}>
              {mentorship.title}
            </a>
          </div>
        </>
      }
    />
  )

  return (
    <BoldSubpage hero={hero}>
      <div className="st__wideWrap">
        <Plate drawing="forest" className="st__wide" />
      </div>

      <section className="st__space container" aria-labelledby="st-space">
        <div className="st__spaceLead">
          <h2 className="bo__eyebrow" id="st-space">
            <span className="bo__rule" aria-hidden="true" />
            {t.space.label}
          </h2>
          <p className="st__spaceQuote" data-reveal>{t.space.lead}</p>
        </div>
        <div className="st__spaceBody">
          {t.space.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="st__room container" aria-labelledby="st-room">
        <h2 className="bo__h2" id="st-room" data-reveal>
          {t.room.title}
        </h2>
        <div className="st__roomGrid">
          <Plate drawing="wall" className="st__tall" />
          <div className="st__roomText">
            <p className="st__roomLead">{t.room.lead}</p>
            <ul className="st__gear" data-reveal="group">
              {t.room.gear.map(([name, detail]) => (
                <li key={name}>
                  <span className="st__gearName">{name}</span>
                  <span className="st__gearDetail">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="st__photo container">
        <Plate drawing="listen" className="st__wide" />
      </div>

      <section className="st__offers container" aria-labelledby="st-offers">
        <h2 className="bo__h2" id="st-offers" data-reveal>
          {t.offersTitle}
        </h2>
        <div className="st__offerGrid">
          {t.offers.map((offer, i) => (
            <article className="st__offer" id={offer.id} key={offer.id} aria-labelledby={`st-${offer.id}`}>
              <Glyph name={offer.glyph} size={88} flush draw delay={i * 0.2} />
              <div className="st__offerHead">
                <h3 className="st__offerTitle" id={`st-${offer.id}`}>
                  {offer.title}
                </h3>
                <p className="st__offerBody">{offer.body}</p>
              </div>
              <ul className="st__points">
                {offer.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="st__offerFoot">
                <a className={i === 0 ? 'bo__btnLight ms__cta' : 'ms__ctaGhost'} href="#contact">
                  {offer.cta}
                </a>
                {offer.note && <span className="st__note">{offer.note}</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ServicesSection />

      <BoldContact />
    </BoldSubpage>
  )
}
