import { useLayoutEffect, useRef, useState } from 'react'
import { closing, screens } from '../data/birthdayContent'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import Ornament from './Ornament'
import { Crest } from './Ornaments'
import WaxSeal from './WaxSeal'
import ObserverMark from './ObserverMark'
import { Arcs, Crescent, DayRing, Ribbon, Spray, Swash } from './ClosingOrnaments'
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

export default function ClosingDispatch() {
  const [pivotRef, pivotState] = useReveal(0.85)
  const [nightRef, nightState] = useReveal(0.6)

  const title = screens.find((s) => s.id === 'closing').title

  return (
    <div className="screen-enter closing">
      <section className="closing__letter" aria-labelledby="screen-title">
        <img className="closing__feather" src={featherImg} alt="" aria-hidden="true" />
        <i className="closing__frame" aria-hidden="true" />
        <i className="closing__vine closing__vine--l closing__vine--paper" aria-hidden="true" />
        <i className="closing__vine closing__vine--r closing__vine--paper" aria-hidden="true" />
        <i className="closing__vine closing__vine--l closing__vine--gild" aria-hidden="true" />
        <i className="closing__vine closing__vine--r closing__vine--gild" aria-hidden="true" />
        <Spray />
        <Spray flip />

        <Crest className="closing__crest" />
        <p className="closing__label closing__eyebrow">{closing.eyebrow}</p>
        <Ornament className="closing__rule" />
        <Ribbon>{closing.label}</Ribbon>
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
        <i className="closing__vine closing__vine--l closing__vine--cont" aria-hidden="true" />
        <i className="closing__vine closing__vine--r closing__vine--cont" aria-hidden="true" />
        {DOTS.map(([x, y, o], i) => (
          <i
            key={i}
            className="closing__dot"
            aria-hidden="true"
            style={{ left: `${x}%`, top: `${y}%`, opacity: o, width: i % 3 ? 2 : 3, height: i % 3 ? 2 : 3 }}
          />
        ))}
        <Crescent />

        <div ref={nightRef} className="closing__markwrap">
          <ObserverMark className="closing__mark" />
          <DayRing />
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
            <p>{closing.signature}</p>
            <Swash />
          </div>
          <div className="closing__close" role="img" aria-label={`${closing.stampTop} · ${closing.stampBottom}`}>
            <WaxSeal className="closing__seal" />
            <div className="closing__band" aria-hidden="true">
              <i />
              <span className="closing__label">{closing.stampTop}</span>
              <b />
              <span className="closing__label">{closing.stampBottom}</span>
              <i />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
