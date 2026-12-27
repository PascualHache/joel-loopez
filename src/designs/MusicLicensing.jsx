import { bundle, euro, libraries, licensing, musicPacks, packDescEs, sfxPacks } from '../data/licensing'
import { Glyph } from '../components/Glyph'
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

/** Music packs show their itch.io cover; SFX packs, a lettered tile. */
function Pack({ pack }) {
  const lang = useLang()
  const t = licensing[lang]
  const desc = pack.desc[lang] ?? ((lang === 'es' && packDescEs[pack.desc]) || pack.desc)

  return (
    <a className="lc__pack" href={pack.href} target="_blank" rel="noreferrer">
      {pack.cover ? (
        <img
          className="lc__cover lc__cover--art"
          src={pack.cover.src}
          srcSet={pack.cover.srcSet}
          sizes="(max-width: 860px) 50vw, 25vw"
          width="630"
          height="500"
          alt=""
          loading="lazy"
        />
      ) : (
        <span className="lc__cover" aria-hidden="true">
          <span className="lc__tag">{t.sfxTag}</span>
          <span className="lc__short">{pack.short[lang]}</span>
        </span>
      )}
      <span className="lc__packText">
        <span className="lc__name">{pack.name}</span>
        <span className="lc__desc">{desc}</span>
      </span>
      <span className="lc__buy">
        <span className="lc__price">{euro(pack.price, lang)}</span>
        <span className="lc__buyLink">
          {t.buy} <External size={12} />
        </span>
      </span>
    </a>
  )
}

/**
 * The licensing half of /music: the bundle offer, the packs to buy today, and
 * where else the 300+ track catalog lives.
 */
export function MusicLicensing() {
  const lang = useLang()
  const t = useCopy(licensing)
  const b = t.bundle

  return (
    <>
      <section className="lc__intro container" id="licensing" aria-labelledby="lc-licensing">
        <div className="bo__subHero">
          <div className="bo__subHeroMain">
            <p className="bo__subLabel">
              <span className="bo__subRule" aria-hidden="true" />
              {t.label}
            </p>
            <h2 className="bo__h2" id="lc-licensing" data-reveal>
              {t.title}
            </h2>
            <p className="bo__subLede">{t.body}</p>
            <div className="bo__subCtas">
              <a className="bo__btnLight" href="#packs">
                {t.browse}
              </a>
              <a className="bo__textLink" href="#platforms">
                {t.elsewhere}
              </a>
            </div>
          </div>
          <div className="bo__subHeroAside">
            <article className="lc__bundle" aria-labelledby="lc-bundle">
              <Glyph name="catalog" size={112} strokeWidth={2} flush draw boil />
              <div className="lc__bundleHead">
                <p className="lc__bundleKicker">{b.kicker}</p>
                <h3 className="lc__bundleTitle" id="lc-bundle">
                  {b.title}
                </h3>
                <p className="lc__bundleBody">{b.body}</p>
              </div>
              <div className="lc__bundlePrice">
                <span className="lc__bundleNow">{euro(bundle.price, lang)}</span>
                <span className="lc__bundleWas">
                  <s>{euro(bundle.was, lang)}</s> {b.was}
                </span>
              </div>
              <a className="lc__bundleCta" href={bundle.href} target="_blank" rel="noreferrer">
                {b.cta} <External />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="lc__section container" id="packs" aria-labelledby="lc-packs">
        <div className="lc__head">
          <h2 className="bo__h2" id="lc-packs" data-reveal>
            {t.packs}
          </h2>
          <p className="lc__note">{t.musicNote}</p>
        </div>
        <div className="lc__packs" data-reveal="group">
          {musicPacks.map((pack) => (
            <Pack pack={pack} key={pack.href} />
          ))}
        </div>
      </section>

      <section className="lc__section container" aria-labelledby="lc-sfx">
        <div className="lc__head">
          <h2 className="bo__h2" id="lc-sfx" data-reveal>
            {t.sfx}
          </h2>
          <span className="lc__badge">18+</span>
        </div>
        <div className="lc__packs">
          {sfxPacks.map((pack) => (
            <Pack pack={pack} key={pack.href} />
          ))}
          <p className="lc__sfxNote">{t.sfxNote}</p>
        </div>
      </section>

      <section className="lc__section container" aria-labelledby="lc-every">
        <h2 className="bo__h2" id="lc-every" data-reveal>
          {t.every}
        </h2>
        <div className="lc__features" data-reveal="group">
          {t.features.map((f) => (
            <div className="lc__feature" key={f.title}>
              <h3 className="lc__featureTitle">{f.title}</h3>
              <p className="lc__featureBody">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lc__section container" id="platforms" aria-labelledby="lc-platforms">
        <div className="lc__head">
          <h2 className="bo__h2" id="lc-platforms" data-reveal>
            {t.also}
          </h2>
          <p className="lc__note">{t.platformsNote}</p>
        </div>
        <nav className="lc__platforms" aria-label={t.platformsLabel}>
          {libraries.map((lib) => (
            <a className="lc__platform" href={lib.href} key={lib.name} target="_blank" rel="noreferrer">
              {lib.name}
              <External />
            </a>
          ))}
        </nav>
      </section>
    </>
  )
}
