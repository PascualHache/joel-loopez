import { useEffect, useRef, useState } from 'react'
import { dance, eventsHref, newsletterHref, tempos, zones } from '../data/dance'
import { Glyph } from '../components/Glyph'
import { Photo } from '../components/Photo'
import { DanceAudio } from '../lib/danceAudio'
import { useCopy } from '../lib/i18n'
import { useMode } from '../lib/useMode'
import { BoldContact, BoldSubpage, ServicesSection, SubHero } from './Bold'
import { DanceFloor } from './DanceFloor'
import './BoldEcstaticDance.css'

const AGREEMENT_NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51]
const OPEN_CHORD = [440, 523.25, 659.25, 783.99, 1046.5]
const ALL_ASLEEP = Object.fromEntries(zones.map((z) => [z.id, false]))

/**
 * The crowd: three rows, back to front, each fern bigger and brighter as it
 * nears the viewer. Fixed jitter keeps the layout stable between renders.
 * `rank` orders them by closeness to the dancer, who join first.
 */
const CROWD = (() => {
  const rows = [
    { n: 10, bottom: 420, s: 1.1, op: 0.5, near: 0.35 },
    { n: 10, bottom: 250, s: 1.5, op: 0.75, near: 0.15 },
    { n: 6, bottom: 36, s: 2.0, op: 1, near: 0, fixed: [5, 15, 25, 67, 78, 89] },
  ]
  const jitter = [
    0.3, -0.6, 0.8, -0.2, 0.5, -0.9, 0.1, 0.7, -0.4, 0.9, -0.7, 0.2, -0.1, 0.6, -0.5, 0.4, -0.8,
    0.0, 0.65, -0.35, 0.15, -0.55, 0.45, -0.25, 0.75, -0.65,
  ]
  const crowd = []
  let k = 0
  rows.forEach((r, ri) => {
    const step = 94 / r.n
    for (let i = 0; i < r.n; i++) {
      const j = jitter[k % jitter.length]
      const left = r.fixed
        ? r.fixed[i] + j * 2
        : 3 + step * (i + 0.5) + j * step * 0.3 - (ri === 1 ? step * 0.25 : 0)
      crowd.push({
        left,
        bottom: r.bottom + Math.round(j * 10),
        head: Math.round(12 * r.s),
        h: Math.round((40 + j * 8) * r.s),
        op: r.op,
        phase: (k * 0.37) % 1,
        tone: (j + 1) / 2,
        dist: Math.abs(left - 48) / 50 + r.near,
      })
      k++
    }
  })
  ;[...crowd.keys()]
    .sort((a, b) => crowd[a].dist - crowd[b].dist)
    .forEach((idx, rank) => {
      crowd[idx].rank = rank
    })
  return crowd
})()

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

/** Subview: accept the floor's agreements, then play the dance floor. */
export function BoldEcstaticDance() {
  useMode('noche')
  const t = useCopy(dance)
  const { agreements } = t
  const [ok, setOk] = useState(() => agreements.map(() => false))
  const [open, setOpen] = useState(false)
  const [showCards, setShowCards] = useState(true)
  const [awake, setAwake] = useState(ALL_ASLEEP)
  const [tempo, setTempo] = useState(1)

  const audio = useRef(null)
  const openTimer = useRef(null)
  if (!audio.current) audio.current = new DanceAudio()

  useEffect(() => {
    const engine = audio.current
    return () => {
      clearTimeout(openTimer.current)
      engine.close()
    }
  }, [])

  useEffect(() => {
    audio.current.update(awake, tempos[tempo])
  }, [awake, tempo])

  function toggleAgreement(i) {
    if (open) return
    const next = ok.slice()
    next[i] = !next[i]
    const all = next.every(Boolean)
    if (next[i]) audio.current.chime(all ? OPEN_CHORD : [AGREEMENT_NOTES[i]])
    setOk(next)
    clearTimeout(openTimer.current)
    if (all) {
      openTimer.current = setTimeout(() => {
        setOpen(true)
        setShowCards(false)
      }, 750)
    }
  }

  function toggleZone(id) {
    audio.current.start()
    setAwake((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const count = ok.filter(Boolean).length
  const total = agreements.length
  const collapsing = open && !showCards

  const awakeCount = zones.filter((z) => awake[z.id]).length
  const energy = (awakeCount / zones.length) * (0.7 + 0.15 * tempo)
  const dancing = Math.round(energy * CROWD.length)
  const bucket = awakeCount ? Math.max(1, Math.min(4, Math.ceil(energy * 4))) : 0

  let hint = t.hints.none
  if (awakeCount === 5) hint = tempo === 2 ? t.hints.all : t.hints.body
  else if (awakeCount > 0) hint = t.hints.some(awakeCount)

  const hero = (
    <SubHero
      glyph="dance"
      title={t.title}
      tagline={open ? t.taglineOpen : t.taglineClosed}
      aside={
        <>
          <p className="bo__subLede">
            {open ? t.leadOpen : t.leadClosed}
          </p>
          <div className="ec__bring">
            <span className="ec__bringLabel">{t.bringLabel}</span>
            <span className="ec__chips">
              {t.bring.map((item) => (
                <span className="ec__chip" key={item}>
                  {item}
                </span>
              ))}
            </span>
          </div>
          <div className="bo__subCtas">
            <a className="bo__btnLight" href={eventsHref} target="_blank" rel="noreferrer">
              {t.events}
            </a>
            <a className="bo__textLink" href="#newsletter">
              {t.hearNext}
            </a>
            <span className="ec__next">{t.next}</span>
          </div>
        </>
      }
    />
  )

  return (
    <BoldSubpage hero={hero}>
      <div className="photo__pair photo__pair--even container" data-reveal="photos">
        <div className="photo__wide">
          <Photo name="ecstatic/energy" widths={[800, 1371]} sizes="(max-width: 760px) 100vw, 570px" alt={t.photos.energy} />
        </div>
        <div className="photo__wide">
          <Photo name="ecstatic/dance" widths={[800, 1536]} sizes="(max-width: 760px) 100vw, 570px" alt={t.photos.dance} />
        </div>
      </div>

      <main className="ec sec container">
      <div className="ec__stage">
        {/* Once the floor opens the agreements fold into this summary line. */}
        <div
          className="ec__fold"
          style={{
            gridTemplateRows: open ? '1fr' : '0fr',
            visibility: open ? 'visible' : 'hidden',
            transition: `grid-template-rows 500ms ease ${showCards ? '0ms' : '450ms'}`,
          }}
        >
          <div className="ec__foldInner">
            <div className="ec__summary">
              <span className="ec__check">
                <Check />
              </span>
              <span className="ec__summaryText">{t.accepted(total)}</span>
              <span className="ec__dots" aria-hidden="true">
                {agreements.map((a) => (
                  <span className="ec__dot" key={a.title} />
                ))}
              </span>
              <button
                type="button"
                className="ec__summaryBtn"
                aria-expanded={showCards}
                onClick={() => setShowCards((v) => !v)}
              >
                {showCards ? t.hide : t.show}
              </button>
            </div>
          </div>
        </div>

        <div
          className="ec__fold"
          style={{
            gridTemplateRows: showCards ? '1fr' : '0fr',
            visibility: showCards ? 'visible' : 'hidden',
            transition: `grid-template-rows 650ms cubic-bezier(0.65, 0, 0.35, 1) ${collapsing ? '480ms' : '0ms'}, visibility 0s linear ${showCards ? '0ms' : '1200ms'}`,
          }}
        >
          <div className="ec__foldInner">
            <section className="ec__agreements" aria-labelledby="ec-agreements">
              <h2 className="bo__h2" id="ec-agreements">
                {t.agreementsTitle}
              </h2>
              <div className="ec__progress">
                <span className="ec__count" role="status">
                  {t.count(count, total)}
                </span>
                <div className="ec__bar">
                  <div className="ec__barFill" style={{ width: `${(count / total) * 100}%` }} />
                </div>
                <span className="ec__progressNote">
                  {count === total ? t.opening : t.openHint}
                </span>
              </div>

              <div className="ec__cards" data-collapsing={collapsing || undefined}>
                {agreements.map((a, i) => (
                  <button
                    type="button"
                    className="ec__card"
                    key={a.title}
                    aria-pressed={ok[i]}
                    onClick={() => toggleAgreement(i)}
                    style={{
                      opacity: collapsing ? 0 : 1,
                      transform: collapsing ? 'translateY(-28px) scale(0.9)' : 'none',
                      '--ec-delay': collapsing ? `${i * 55}ms` : '0ms',
                    }}
                  >
                    <span className="ec__cardTop">
                      <span className="ec__cardNum">{String(i + 1).padStart(2, '0')}</span>
                      <span className="ec__cardIcon">{ok[i] && <Check />}</span>
                    </span>
                    <span className="ec__cardTitle">{a.title}</span>
                    <span className="ec__cardDesc">{a.desc}</span>
                    <span className="ec__cardLabel">{ok[i] ? t.cardOn : t.cardOff}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section
          className="ec__fold ec__floorFold"
          aria-labelledby="ec-floor"
          style={{
            gridTemplateRows: open ? '1fr' : '0fr',
            visibility: open ? 'visible' : 'hidden',
          }}
        >
          <div className="ec__foldInner">
            <div
              className="ec__floorWrap"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'none' : 'translateY(32px)',
              }}
            >
              <div className="ec__head">
                <h2 className="bo__h2" id="ec-floor">
                  {t.floor}
                </h2>
                <p className="ec__note">{t.headphones}</p>
              </div>

              <div className="ec__floor">
                <DanceFloor
                  crowd={CROWD}
                  awake={awake}
                  bpm={tempos[tempo]}
                  energy={energy}
                  dancing={dancing}
                  audio={audio}
                />

                <span className="ec__mood">{t.floorLabel} · {t.moods[bucket]}</span>
                <Zones awake={awake} labels={t.zones} onToggle={toggleZone} />
              </div>

              <div className="ec__controls">
                <div className="ec__tempos">
                  <span className="ec__tempoLabel">{t.tempo}</span>
                  {tempos.map((bpm, i) => (
                    <button
                      type="button"
                      className="ec__pill"
                      key={bpm}
                      aria-pressed={i === tempo}
                      onClick={() => setTempo(i)}
                    >
                      {t.tempos[i]} <span className="ec__bpm">{bpm} BPM</span>
                    </button>
                  ))}
                </div>
                <p className="ec__hint" role="status">
                  {hint}
                </p>
                <button type="button" className="ec__pill" onClick={() => setAwake(ALL_ASLEEP)}>
                  {t.silence}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
      </main>

      <Decks t={t.decks} alt={t.photos.dj} />

      <Newsletter t={t.newsletter} />

      <ServicesSection />

      <BoldContact />
    </BoldSubpage>
  )
}

/** Joel at the decks, for whoever wants to book a set. */
function Decks({ t, alt }) {
  return (
    <section className="sec" aria-labelledby="ec-decks">
      <div className="ec__decks container">
        <Photo name="ecstatic/dj" widths={[640, 1086]} sizes="(max-width: 860px) 100vw, 560px" alt={alt} className="photo--tall" loading="lazy" />
        <div className="ec__decksText">
          <h2 className="bo__h2" id="ec-decks" data-reveal>
            {t.title}
          </h2>
          <p className="bo__tagline">{t.lead}</p>
          <p className="ec__decksBody">{t.body}</p>
          <div className="bo__subCtas">
            <a className="bo__btnLight" href="#contact" data-topic="dj">
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The way to hear about the next date. */
function Newsletter({ t }) {
  return (
    <section className="sec" data-band="musgo" id="newsletter" aria-labelledby="ec-newsletter">
      <div className="ec__news container">
        <Glyph name="catalog" size={120} strokeWidth={2} flush draw className="ec__newsGlyph" />
        <div className="ec__newsText">
          <h2 className="bo__h2" id="ec-newsletter" data-reveal>
            {t.title}
          </h2>
          <p className="ec__newsBody">{t.body}</p>
        </div>
        <div className="ec__newsCta">
          <a className="bo__btnLight" href={newsletterHref} target="_blank" rel="noreferrer">
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

/** The dancer's switches, one beside each part of the body. */
function Zones({ awake, labels, onToggle }) {
  return (
    <div className="ec__figure">
      {zones.map((z) => {
        const on = awake[z.id]
        return (
          <button
            type="button"
            className="ec__zone"
            key={z.id}
            aria-pressed={on}
            onClick={() => onToggle(z.id)}
            data-side={z.x < 50 ? 'left' : 'right'}
            style={{ '--x': `${z.x}%`, top: `${z.y}%` }}
          >
            <span className="ec__zoneDot" style={{ background: on ? z.color : 'var(--border-strong)' }} />
            {labels[z.id]}
          </button>
        )
      })}
    </div>
  )
}
