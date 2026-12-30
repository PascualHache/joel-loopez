import { useEffect, useRef, useState } from 'react'
import { music } from '../data/music'
import { useLang } from '../lib/i18n'
import { PlayIcon } from './Icons'
import './Photo.css'
import './Works.css'

const playerSrc = (work) =>
  `https://player.vimeo.com/video/${work.id}?${work.hash ? `h=${work.hash}&` : ''}autoplay=1&title=0&byline=0&portrait=0&dnt=1`
const pageHref = (work) => ['https://vimeo.com', work.id, work.hash].filter(Boolean).join('/')

/** Works to watch: a cover each, playing in a dialog. The covers come from Sanity: nothing loads from Vimeo until one is opened. */
export function Works({ items }) {
  const lang = useLang()
  const t = music[lang]
  const metaOf = (work) => work.meta?.[lang]
  const [active, setActive] = useState(null)
  const dialog = useRef(null)

  // The native dialog brings Esc, the backdrop and focus return for free.
  useEffect(() => {
    const el = dialog.current
    if (active && !el.open) el.showModal()
    if (!active && el.open) el.close()
  }, [active])

  return (
    <>
      <div className="wk__videos">
        {items.map((work) => (
          <button
            type="button"
            className="wk__video"
            key={work.id}
            onClick={() => setActive(work)}
            aria-label={[`${t.play} ${work.title}`, metaOf(work)].filter(Boolean).join(', ')}
          >
            <span className="wk__poster">
              <img
                className="photo"
                src={work.poster.src}
                srcSet={work.poster.srcSet}
                sizes="(max-width: 760px) 100vw, 400px"
                width="1280"
                height="720"
                alt=""
                loading="lazy"
              />
              <span className="wk__videoPlay" aria-hidden="true">
                <PlayIcon size={18} />
              </span>
              <span className="wk__length" aria-hidden="true">
                {work.length}
              </span>
            </span>
            <span className="wk__videoMeta">
              <span className="wk__videoTitle">{work.title}</span>
              {work.meta && <span className="wk__videoSub">{metaOf(work)}</span>}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="wk__dialog"
        data-mode="noche"
        aria-labelledby="wk-player-title"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && setActive(null)}
      >
        {active && (
          <div className="wk__player">
            <div className="wk__playerHead">
              <div>
                <p className="wk__playerTitle" id="wk-player-title">
                  {active.title}
                </p>
                {active.meta && <p className="wk__playerMeta">{metaOf(active)}</p>}
              </div>
              <button
                type="button"
                className="wk__close"
                onClick={() => setActive(null)}
                aria-label={t.close}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" />
                </svg>
              </button>
            </div>
            <div className="wk__frame">
              <iframe
                src={playerSrc(active)}
                title={[active.title, metaOf(active)].filter(Boolean).join(' — ')}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <a
              className="wk__vimeoLink"
              href={pageHref(active)}
              target="_blank"
              rel="noreferrer"
            >
              {t.open} ↗
            </a>
          </div>
        )}
      </dialog>
    </>
  )
}
