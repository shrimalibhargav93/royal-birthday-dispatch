import { useId, useLayoutEffect, useRef, useState } from 'react'
import { privileges } from '../data/birthdayContent'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import { Guilloche, Vine } from './Ornaments'
import ObserverMark from './ObserverMark'
import './WishPass.css'

// The Royal Wish Pass: the one thing on this screen that is not from the Office.
// It is a certificate, always readable and never locked. There is no form, button or link:
// the offer is to message the sender directly.
//
// One-time reveal (see WishPass.css): the sheet rises and fades in when about a third of it is
// on screen, and the Observer's Mark in the seal lights up when the seal itself is on screen
// (her star, then the thread, then the observer's star).
// The page is complete without any of it: with reduced motion, or if IntersectionObserver is
// missing, nothing is armed and everything simply shows.

// 'lit' (just shown) -> 'armed' (waiting) -> 'arrived' (plays once)
function useArrival(threshold) {
  const ref = useRef(null)
  const [state, setState] = useState('lit')

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return undefined
    setState('armed') // before the first paint, so there is no flash
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('arrived')
          io.disconnect()
        }
      },
      // the bottom margin keeps the sticky button's strip from counting as visible area
      { threshold, rootMargin: '0px 0px -80px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, state]
}

// Corner flourish, drawn once and mirrored by CSS for the other three corners.
function Corner({ className }) {
  return (
    <svg className={`wish__corner ${className}`} viewBox="0 0 30 30" width="30" height="30" aria-hidden="true" focusable="false">
      <path d="M2 28 V12 C2 6.5 6.5 2 12 2 H28" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M7 24 V13 C7 9.7 9.7 7 13 7 H24" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
      <path d="M6 2.8 L9 6 L6 9.2 L3 6 Z" fill="currentColor" />
      <path d="M13.5 13.5c4-1 6.5-3.6 7.6-8-4 1.2-6.6 3.8-7.6 8Z" fill="var(--green)" stroke="none" />
      <path d="M13.5 13.5c1-4 3.6-6.6 8-7.6-1.2 4-3.8 6.6-8 7.6Z" fill="var(--green-deep)" stroke="none" opacity=".8" />
    </svg>
  )
}

// A four-pointed star
const star = (cx, cy, r) =>
  `M${cx} ${cy - r} Q${cx + r * 0.16} ${cy - r * 0.16} ${cx + r} ${cy} Q${cx + r * 0.16} ${cy + r * 0.16} ${cx} ${cy + r} Q${cx - r * 0.16} ${cy + r * 0.16} ${cx - r} ${cy} Q${cx - r * 0.16} ${cy - r * 0.16} ${cx} ${cy - r}Z`

// Small constellation across the top of the certificate
function Sky() {
  return (
    <svg className="wish__sky" viewBox="0 0 168 34" width="168" height="34" aria-hidden="true" focusable="false">
      <polyline
        points="10,26 44,14 84,19 124,8 158,22"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="1.5 3"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path d={star(84, 19, 8)} fill="currentColor" />
      <path d={star(44, 14, 4)} fill="currentColor" />
      <path d={star(124, 8, 4.5)} fill="currentColor" />
      <circle cx="10" cy="26" r="1.5" fill="currentColor" />
      <circle cx="158" cy="22" r="1.5" fill="currentColor" />
    </svg>
  )
}

// Embossed gold seal: a scalloped rim, rings, and a burgundy face that holds the mark.
const SCALLOPS = 22
const scallopPath = (() => {
  const cx = 66
  const cy = 66
  const rIn = 58
  const rOut = 63.5
  let d = ''
  for (let i = 0; i < SCALLOPS * 2; i++) {
    const a = (i / (SCALLOPS * 2)) * Math.PI * 2
    const r = i % 2 === 0 ? rOut : rIn
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.sin(a)).toFixed(2)} ${(cy - r * Math.cos(a)).toFixed(2)} `
  }
  return `${d}Z`
})()

function SealRim({ id }) {
  return (
    <svg className="wish__rim" viewBox="0 0 132 132" width="132" height="132" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dfae" />
          <stop offset="0.45" stopColor="#d8bd83" />
          <stop offset="1" stopColor="#a98a4e" />
        </linearGradient>
        <linearGradient id={`${id}-gold-rev`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f1dfae" />
          <stop offset="0.5" stopColor="#c9ac6c" />
          <stop offset="1" stopColor="#9a7c43" />
        </linearGradient>
      </defs>
      <path d={scallopPath} fill={`url(#${id}-gold)`} stroke="#8d7140" strokeWidth="0.6" strokeLinejoin="round" />
      <circle cx="66" cy="66" r="56.4" fill="none" stroke="var(--teal)" strokeWidth="1.8" />
      <circle cx="66" cy="66" r="55" fill="none" stroke="#fbf0cf" strokeWidth="0.8" opacity="0.7" />
      <circle cx="66" cy="66" r="52" fill={`url(#${id}-gold-rev)`} />
      <circle cx="66" cy="66" r="50" fill="none" stroke="#8d7140" strokeWidth="0.7" opacity="0.8" />
    </svg>
  )
}

export default function WishPass() {
  const { wish } = privileges
  const sealId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [sheetRef, sheetState] = useArrival(0.35)
  const [sealRef, sealState] = useArrival(0.6)

  return (
    <section className="wish" aria-labelledby="wish-heading">
      <div ref={sheetRef} className={`wish__sheet is-${sheetState}`}>
        <Corner className="wish__corner--tl" />
        <Corner className="wish__corner--tr" />
        <Corner className="wish__corner--bl" />
        <Corner className="wish__corner--br" />

        <Guilloche className="wish__band wish__band--top" color="var(--gold-deep)" opacity={0.5} />
        <Guilloche className="wish__band wish__band--bottom" color="var(--gold-deep)" opacity={0.5} />

        <Sky />
        <p className="wish__label wish__ribbon">
          <span>{wish.label}</span>
        </p>
        <h2 id="wish-heading" className="wish__heading">
          {wish.heading}
        </h2>
        <p className="wish__opening">{wish.opening}</p>
        <Vine className="wish__rule" w={260} h={32} petal="var(--berry)" petalHi="var(--berry-hi)" small="var(--blush)" />

        <p className="wish__text">{wish.body}</p>

        <h3 className="wish__ask-heading">{wish.askHeading}</h3>
        <ul className="wish__asks" role="list">
          {wish.asks.map((ask) => (
            <li key={ask}>{ask}</li>
          ))}
        </ul>

        <p className="wish__text">{wish.how}</p>
        <p className="wish__promise">{wish.promise}</p>

        <div className="wish__foot">
          <p className="wish__validity">{wish.validity}</p>
          <div ref={sealRef} className={`wish__seal is-${sealState}`} aria-hidden="true">
            <svg className="wish__tails" viewBox="0 0 132 176" aria-hidden="true" focusable="false">
              <path d="M52 100L34 168l16-9 10 13 10-66Z" fill="var(--berry-deep)" />
              <path d="M80 100l18 68-16-9-10 13-10-66Z" fill="var(--berry)" />
              <path d="M52 100L34 168l16-9" fill="none" stroke="var(--berry-hi)" strokeWidth=".8" opacity=".7" />
              <path d="M80 100l18 68-16-9" fill="none" stroke="var(--berry-hi)" strokeWidth=".8" opacity=".7" />
            </svg>
            <SealRim id={sealId} />
            <div className="wish__face">
              <ObserverMark className="wish__mark" />
            </div>
          </div>
          <p className="wish__signature">{wish.signature}</p>
        </div>
      </div>
    </section>
  )
}
