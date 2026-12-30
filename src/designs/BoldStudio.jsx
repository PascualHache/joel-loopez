import { studio } from '../data/studio'
import { Glyph } from '../components/Glyph'
import { Photo } from '../components/Photo'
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
      title={t.title}
      tagline={t.tagline}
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
      <div className="photo__pair container" data-reveal="photos">
        <div className="photo__tall">
          <Photo name="studio/estudio1" widths={[640, 1280]} sizes="(max-width: 760px) 100vw, 380px" alt={t.photos.mic} />
        </div>
        <div className="photo__wide">
          <Photo name="studio/ext1" widths={[800, 1600]} sizes="(max-width: 760px) 100vw, 760px" alt={t.photos.chair} />
        </div>
      </div>

      <section className="sec" aria-labelledby="st-space">
        <div className="st__space container">
          <div className="st__spaceLead">
            <h2 className="bo__h2" id="st-space" data-reveal>
              {t.space.title}
            </h2>
            <p className="bo__tagline">{t.space.lead}</p>
          </div>
          <div className="st__spaceBody">
            {t.space.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" data-band aria-labelledby="st-room">
        <div className="sec__inner container">
          <h2 className="bo__h2" id="st-room" data-reveal>
            {t.room.title}
          </h2>
          <div className="st__roomGrid">
            <Photo name="studio/instruments" widths={[640, 1280]} sizes="(max-width: 860px) 100vw, 720px" alt={t.photos.instruments} className="photo--tall st__roomPhoto" loading="lazy" />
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
        </div>
      </section>

      <div className="st__photo">
        <div className="photo__pair photo__pair--even container" data-reveal="photos">
          <div className="photo__wide">
            <Photo name="studio/window" widths={[800, 1600]} sizes="(max-width: 760px) 100vw, 570px" alt={t.photos.window} loading="lazy" />
          </div>
          <div className="photo__wide">
            <Photo name="studio/back" widths={[800, 1600]} sizes="(max-width: 760px) 100vw, 570px" alt={t.photos.back} loading="lazy" />
          </div>
        </div>
      </div>

      <section className="sec" aria-labelledby="st-offers">
        <div className="sec__inner container">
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
                  <a className={i === 0 ? 'bo__btnLight ms__cta' : 'ms__ctaGhost'} href="#contact" data-topic={offer.id}>
                    {offer.cta}
                  </a>
                  {offer.note && <span className="st__note">{offer.note}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />

      <BoldContact />
    </BoldSubpage>
  )
}
