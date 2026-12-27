import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contact, contactForm, contactFormKey } from '../data/site'
import { basePath, localize, useLang } from '../lib/i18n'
import { Glyph } from './Glyph'
import './ContactForm.css'

const ENDPOINT = 'https://api.web3forms.com/submit'

/** Nobody writes a message faster than this; scripts do. */
const MIN_FILL_MS = 3000

/** What each page is most likely asked about. */
const PAGE_TOPIC = {
  '/the-studio': 'production',
  '/ecstatic-dance': 'dj',
  '/privacy': 'other',
  '/legal': 'other',
}

/** The glyph drawn in the corner for each topic. */
const TOPIC_GLYPH = {
  project: 'custom-music',
  licensing: 'catalog',
  production: 'production',
  mentorship: 'seed',
  dj: 'dance',
  other: 'listen',
}

/**
 * The contact form. Any `<a href="#contact" data-topic="…">` on the page picks
 * its topic. With `contactFormKey` set, Web3Forms emails the message to Joel;
 * until then, sending opens the visitor's own mail app with it written.
 */
export function ContactForm() {
  const lang = useLang()
  const t = contactForm[lang]
  const path = basePath(useLocation().pathname)
  const [topic, setTopic] = useState(PAGE_TOPIC[path] ?? 'project')
  const [status, setStatus] = useState('idle')
  const shownAt = useRef(0)
  const done = useRef(null)

  useEffect(() => {
    shownAt.current = performance.now()
    const pick = (event) => {
      const link = event.target.closest?.('a[data-topic]')
      if (link) setTopic(link.dataset.topic)
    }
    document.addEventListener('click', pick)
    return () => document.removeEventListener('click', pick)
  }, [])

  // The form goes away once sent: leave the focus on what replaces it.
  useEffect(() => {
    if (status === 'sent') done.current?.focus()
  }, [status])

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const subject = `${t.topics[topic]} — ${data.name}`

    if (data.botcheck || performance.now() - shownAt.current < MIN_FILL_MS) {
      setStatus('error')
      return
    }

    if (!contactFormKey) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactFormKey,
          subject,
          name: data.name,
          email: data.email,
          topic: t.topics[topic],
          message: data.message,
        }),
      })
      const result = await response.json()
      setStatus(response.ok && result.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="cf cf--sent" data-mode="dia" ref={done} tabIndex={-1} role="status">
        <p className="cf__sentTitle">{t.sentTitle}</p>
        <p>{t.sent}</p>
        <button type="button" className="cf__again" onClick={() => setStatus('idle')}>
          {t.again}
        </button>
      </div>
    )
  }

  return (
    <form className="cf" data-mode="dia" aria-label={t.label} onSubmit={submit}>
      <fieldset className="cf__topics">
        <legend>{t.topic}</legend>
        {Object.entries(t.topics).map(([id, label]) => (
          <label className="cf__topic" key={id}>
            <input
              type="radio"
              name="topic"
              value={id}
              className="visually-hidden"
              checked={topic === id}
              onChange={() => setTopic(id)}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <Glyph key={topic} name={TOPIC_GLYPH[topic]} size={72} strokeWidth={2} draw className="cf__glyph" />
      <label className="cf__field">
        <span>{t.name}</span>
        <input name="name" type="text" autoComplete="name" maxLength={100} required />
      </label>
      <label className="cf__field">
        <span>{t.email}</span>
        <input name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="cf__field cf__field--wide">
        <span>{t.message}</span>
        <textarea name="message" rows={3} maxLength={1500} placeholder={t.hints[topic]} required />
      </label>
      {/* Trap: people never see it, bots tick it. */}
      <input type="checkbox" name="botcheck" className="cf__trap" tabIndex={-1} aria-hidden="true" />
      <div className="cf__foot">
        <button type="submit" className="bo__btn cf__send" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.send}
        </button>
        <p className="cf__privacy">
          {t.privacy} <Link to={localize('/privacy', lang)}>{t.privacyLink}</Link>
        </p>
      </div>
      <p className="cf__status" role="status">
        {(status === 'error' || status === 'mail') && (
          <>
            {t[status]} <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </>
        )}
      </p>
    </form>
  )
}
