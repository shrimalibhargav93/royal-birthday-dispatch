import { useLayoutEffect, useRef, useState } from 'react'
import { closing, screens } from '../data/birthdayContent'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import Crown from './Crown'
import Ornament from './Ornament'
import CornerOrnament from './CornerOrnament'
import ObserverMark from './ObserverMark'
import featherImg from '../assets/feather-a.webp'
import './Closing.css'

// Screen 6, the last one: an ivory letter that darkens, without a seam, into the night sky,
// then a quiet sign-off. There is no button and no link; the stamp at the end is decoration.
//
// Reveal (see Closing.css). The page is complete without any of it: the static CSS is the
// finished, fully visible state. Two things are revealed as the reader arrives:
//   - "Yes, someone."  fades in once, when it is on screen
//   - the Observer's Mark, then the message, signature and stamp, in sequence
//
// useReveal states:
//   'static'   nothing is hidden or animated (reduced motion, or no way to measure)
//   'armed'    waiting, hidden; set before the first paint so there is no flash
//   'shown'    plays the animation once
//   'instant'  the reader has already scrolled to or past it, so everything is simply visible

function useReveal(minVisible) {
  const ref = useRef(null)
  const [state, setState] = useState('static')

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return undefined
    setState('armed')

    let done = false
    let frame = 0
    let first = 0

    const finish = (next) => {
      done = true
      setState(next)
      stop()
    }

    // IntersectionObserver only reports threshold crossings, so a fast fling from below the
    // screen to above it could skip the callback and leave the content hidden for good.
    // Measuring on every scroll (one frame at a time) cannot miss the moment.
    const check = () => {
      frame = 0
      if (done) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      if (r.height <= 0) return
      const seen = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0))
      if (seen / r.height >= minVisible) finish('shown')
      else if (r.top < 0) finish('instant') // already scrolled past it: do not make anyone wait
    }
    const schedule = () => {
      if (!frame && !done) frame = requestAnimationFrame(check)
    }
    function stop() {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(first)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // First look after the app has put the page back at the top (it does that just after mount)
    first = requestAnimationFrame(() => {
      first = requestAnimationFrame(check)
    })

    return stop
  }, [minVisible])

  return [ref, state]
}

// Faint stars scattered across the night (position in %, opacity)
const DOTS = [
  [9, 7, 0.5],
  [89, 10, 0.35],
  [20, 24, 0.28],
  [94, 33, 0.45],
  [6, 46, 0.3],
  [84, 55, 0.5],
  [27, 62, 0.26],
  [72, 70, 0.34],
  [12, 84, 0.3],
  [91, 88, 0.4],
]

// Three fine arcs around Her Ladyship's star, in the mark's own 76 x 56 space
const HER = [58, 18]
const pt = (r, deg) => {
  const a = (deg * Math.PI) / 180
  return [+(HER[0] + r * Math.cos(a)).toFixed(2), +(HER[1] + r * Math.sin(a)).toFixed(2)]
}
const arc = (r, from, to) => {
  const [x1, y1] = pt(r, from)
  const [x2, y2] = pt(r, to)
  const sweep = (((to - from) % 360) + 360) % 360
  return `M${x1} ${y1} A${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${x2} ${y2}`
}
const ARCS = [
  { r: 23, from: 150, to: 300, width: 0.42, opacity: 0.46, dotR: 0.7, dotOpacity: 0.7 },
  { r: 30, from: 318, to: 62, width: 0.38, opacity: 0.3, dotR: 0.8, dotOpacity: 0.6 },
  { r: 37, from: 196, to: 250, width: 0.34, opacity: 0.2, dotR: 0.6, dotOpacity: 0.5 },
]

function Arcs() {
  return (
    <svg className="closing__arcs" viewBox="0 0 76 56" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#b9a06b" strokeLinecap="round">
        {ARCS.map((a) => (
          <path key={a.r} d={arc(a.r, a.from, a.to)} strokeWidth={a.width} opacity={a.opacity} />
        ))}
      </g>
      <g fill="#b9a06b">
        {ARCS.map((a) => {
          const [x, y] = pt(a.r, a.to)
          return <circle key={a.r} cx={x} cy={y} r={a.dotR} opacity={a.dotOpacity} />
        })}
      </g>
    </svg>
  )
}

export default function ClosingDispatch() {
  const [pivotRef, pivotState] = useReveal(0.85)
  const [nightRef, nightState] = useReveal(0.6)

  const title = screens.find((s) => s.id === 'closing').title

  return (
    <div className="screen-enter closing">
      <section className="closing__letter" aria-labelledby="screen-title">
        <img className="closing__feather" src={featherImg} alt="" aria-hidden="true" />
        <i className="closing__frame" aria-hidden="true" />
        <CornerOrnament position="tl" />
        <CornerOrnament position="tr" />

        <Crown className="closing__crest" />
        <p className="closing__label closing__eyebrow">{closing.eyebrow}</p>
        <Ornament className="closing__rule" />
        <p className="closing__label closing__addendum">{closing.label}</p>
        <h1 id="screen-title" className="closing__title">
          {title}
        </h1>

        <p className="closing__salutation">{closing.salutation}</p>
        <p className="closing__official">{closing.official}</p>

        <div className="closing__off">
          <i aria-hidden="true" />
          <span className="closing__label">{closing.offRecord}</span>
          <i aria-hidden="true" />
        </div>

        <p className="closing__body">{closing.p1}</p>
        <p ref={pivotRef} className={`closing__pivot is-${pivotState}`}>
          {closing.pivot}
          <span>{closing.pivotNote}</span>
        </p>
        <p className="closing__body">{closing.p2}</p>
        <p className="closing__body">{closing.p3}</p>
        <p className="closing__formal">{closing.formal}</p>
      </section>

      <section className={`closing__night is-${nightState}`} aria-labelledby="closing-night-title">
        {DOTS.map(([x, y, o], i) => (
          <i
            key={i}
            className="closing__dot"
            aria-hidden="true"
            style={{ left: `${x}%`, top: `${y}%`, opacity: o, width: i % 3 ? 2 : 3, height: i % 3 ? 2 : 3 }}
          />
        ))}

        <div ref={nightRef} className="closing__markwrap">
          <ObserverMark className="closing__mark" />
          <Arcs />
        </div>

        <div className="closing__msg">
          <h2 id="closing-night-title" className="closing__night-title">
            {closing.night}
          </h2>
          <p className="closing__line">{closing.nightLine}</p>
          <p className="closing__soft">{closing.soft}</p>
        </div>

        <div className="closing__tail">
          <div className="closing__sign">
            <i aria-hidden="true" />
            <p>{closing.signature}</p>
          </div>
          <div className="closing__stamp" role="img" aria-label={`${closing.stampTop} · ${closing.stampBottom}`}>
            <span className="closing__label" aria-hidden="true">
              {closing.stampTop}
            </span>
            <span className="closing__diamond" aria-hidden="true" />
            <span className="closing__label" aria-hidden="true">
              {closing.stampBottom}
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
