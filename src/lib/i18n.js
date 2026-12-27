import { useLocation } from 'react-router-dom'

/**
 * Two languages, told apart by the URL: English at `/…`, Spanish at `/es/…`,
 * with the same paths under both. Copy lives in src/data as `{ en, es }`.
 */
export const LANGS = ['en', 'es']

export const langOf = (pathname) => (/^\/es(\/|$)/.test(pathname) ? 'es' : 'en')

/** The path without its language: `/es/music` → `/music`, `/es` → `/`. */
export const basePath = (pathname) => pathname.replace(/^\/es(?=\/|$)/, '').replace(/(.)\/$/, '$1') || '/'

/** `/music` in the given language; a hash or query is kept. */
export const localize = (to, lang) => (lang === 'es' ? `/es${to === '/' ? '' : to}` : to)

export const useLang = () => langOf(useLocation().pathname)

/** Picks the current language out of `{ en, es }`. */
export const useCopy = (copy) => copy[useLang()]
