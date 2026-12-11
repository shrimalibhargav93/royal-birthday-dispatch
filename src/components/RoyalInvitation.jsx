import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { screens, invitation } from '../data/birthdayContent'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import {
  READING_MS,
  REDUCED_SETTLE_MS,
  SETTLE_MS,
  VELVET_CLEAR_MS,
  timingVars,
} from '../utils/invitationTiming'
import Crown from './Crown'
import Ornament from './Ornament'
import LetterSheet from './LetterSheet'
import WaxSeal, { WaxSealUpper } from './WaxSeal'
import { BotanicalsBack, BotanicalsFront, Petals } from './Botanicals'
import './RoyalInvitation.css'

// The opening animation takes about 1.5s (see RoyalInvitation.css): the seal cracks, the
// flap opens, the letter slides out, the envelope falls away and the letter comes forward
// to the middle of the screen. Then it stays there, under the lamplight, long enough to be
// read (READING_MS), before the velvet clears and the next screen arrives.
//
// All the durations live in utils/invitationTiming.js, which also hands them to the CSS.
// Tapping again at any point skips straight ahead.
//
// data-state:  closed -> opening (tap) -> leaving (reading is over, velvet clears) -> next screen
// The reading count only runs while the page is visible: it stops when the tab or the
// browser is hidden and carries on from where it was.

// While the flap is open it reaches well above the envelope: about this fraction of the
// envelope's height. The whole arrangement settles downwards as it opens (like the camera
// dipping) by as much as this screen needs, so the open flap never runs into the letterhead.
const FLAP_REACH = 0.54
const DOLLY_MARGIN_PX = 16

export default function RoyalInvitation({ onNext }) {
  const screen = screens.find((s) => s.id === 'invitation')
  // 'closed' | 'opening' | 'leaving'
  const [phase, setPhase] = useState('closed')
  const opening = phase !== 'closed'
  const timer = useRef(null)
  const advanced = useRef(false)
  const rootRef = useRef(null)
  const frameRef = useRef(null)
  const letterheadRef = useRef(null)
  const stageRef = useRef(null)
  const letterRef = useRef(null)

  // The title is typeset in two sizes ("A Royal" small, "Invitation" large). It is still
  // the one title from birthdayContent.js, just split at its last space.
  const words = screen.title.split(' ')
  const titleMain = words.pop()
  const titleLead = words.join(' ')

  // The pausable countdown used for the reading pause and the velvet clearing after it.
  // { id: timeout id (0 when stopped), left: ms still to wait, at: when it last started, fn }
  const clock = useRef({ id: 0, left: 0, at: 0, fn: null })

  const startClock = () => {
    const c = clock.current
    if (!c.fn || c.id || document.visibilityState === 'hidden') return
    c.at = performance.now()
    c.id = setTimeout(() => {
      const fn = c.fn
      c.fn = null
      c.id = 0
      fn()
    }, c.left)
  }
  const stopClock = () => {
    const c = clock.current
    if (!c.id) return
    clearTimeout(c.id)
    c.id = 0
    c.left = Math.max(0, c.left - (performance.now() - c.at))
  }
  const armClock = (ms, fn) => {
    stopClock()
    clock.current = { id: 0, left: ms, at: 0, fn }
    startClock() // (does nothing while hidden: it starts when the page is next visible)
  }

  // Hidden tab -> stop counting; visible again -> carry on with what was left.
  useEffect(() => {
    const onVisibility = () => (document.visibilityState === 'hidden' ? stopClock() : startClock())
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // If the screen goes away mid-animation, make sure no timer can fire later.
  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(clock.current.id)
      clock.current.fn = null
    },
    [],
  )

  const advance = () => {
    if (advanced.current) return // never move on twice
    advanced.current = true
    clearTimeout(timer.current)
    clearTimeout(clock.current.id)
    clock.current.fn = null
    onNext()
  }

  // The letter has settled: read it. Then the velvet clears, then the next screen.
  const beginReading = () => {
    armClock(READING_MS, () => {
      setPhase('leaving')
      armClock(VELVET_CLEAR_MS, advance)
    })
  }

  // The letter is drawn at the size it will END at (a little larger than the envelope's
  // opening makes it look) and shrunk while it is tucked inside. That way it only ever
  // scales UP as far as 1, and its fine detail stays sharp. This works out that size for
  // this screen and hands it to the CSS (--lw --lh), together with how much to shrink it
  // while it waits (--rs) and how far it rises out of the envelope (--rise).
  const sizeLetter = () => {
    const root = rootRef.current
    const frame = frameRef.current
    const letter = letterRef.current
    if (!root || !frame || !letter) return
    const envelope = letter.parentElement
    const fitsEnvelope = envelope.clientWidth * 0.9 // the width the envelope's opening allows
    // As large as the frame comfortably allows, plus the 5% we want it to read as
    // "the" focal point (this keeps about 8px between the letter and the gold frame).
    const width = 1.05 * Math.min(1.12 * fitsEnvelope, 0.9 * frame.offsetWidth)
    root.style.setProperty('--lw', `${width.toFixed(1)}px`)
    root.style.setProperty('--lh', `${((width * 236) / 334).toFixed(1)}px`)
    root.style.setProperty('--rs', ((0.86 * fitsEnvelope) / width).toFixed(4))
    root.style.setProperty('--rise', `${(0.414 * envelope.clientHeight).toFixed(1)}px`)
  }

  useLayoutEffect(() => {
    sizeLetter()
    window.addEventListener('resize', sizeLetter)
    return () => window.removeEventListener('resize', sizeLetter)
  }, [])

  // Works out where the letter has to travel to, for this screen's exact size, and hands
  // the numbers to the CSS as custom properties (--lx, --ly, --lr, --drop, --dolly).
  // Measured just before the animation starts, while everything is still at rest.
  const planLetterFlight = () => {
    const root = rootRef.current
    const frame = frameRef.current
    const stage = stageRef.current
    const letter = letterRef.current
    if (!root || !frame || !stage || !letter) return
    try {
      sizeLetter()
      const f = frame.getBoundingClientRect()
      const l = letter.getBoundingClientRect() // at rest: shrunk, on the tilted stage
      const envelopeEl = letter.parentElement
      const envelopeHeight = envelopeEl.offsetHeight

      // How far the arrangement has to settle so the open flap clears the letterhead.
      // Only as much as needed, and never more than the room left below the envelope.
      const lh = letterheadRef.current.getBoundingClientRect()
      const env = envelopeEl.getBoundingClientRect()
      const needed = Math.ceil(FLAP_REACH * envelopeHeight - (env.top - lh.bottom)) + DOLLY_MARGIN_PX
      const room = Math.max(0, Math.floor(f.bottom - env.bottom - 6))
      const dolly = Math.min(Math.max(0, needed), room)
      const tilt = Math.atan2(...(([m]) => [m.b, m.a])([new DOMMatrix(getComputedStyle(stage).transform)]))

      // Where it ends up: the middle of the frame, a touch above true centre. (It scales
      // about its own middle, so only its middle matters; and the stage itself will have
      // settled `dolly` px lower by then.)
      const dx = f.left + f.width / 2 - (l.left + l.width / 2)
      const dy = f.top + f.height * 0.47 - (l.top + l.height / 2) - dolly
      // The stage is tilted a couple of degrees, and the letter moves along the stage's
      // own directions, so turn the screen-space move into the stage's
      const lx = dx * Math.cos(tilt) + dy * Math.sin(tilt)
      const ly = -dx * Math.sin(tilt) + dy * Math.cos(tilt)

      root.style.setProperty('--lx', `${lx.toFixed(1)}px`)
      root.style.setProperty('--ly', `${ly.toFixed(1)}px`)
      root.style.setProperty('--dolly', `${dolly}px`)
      // It finishes almost level (a hair off, like a letter held in the hand)
      root.style.setProperty('--lr', `${(-0.8 - (tilt * 180) / Math.PI).toFixed(2)}deg`)
      // How far the empty envelope falls: well clear of the letter
      root.style.setProperty('--drop', `${(envelopeHeight * 1.05).toFixed(0)}px`)
    } catch {
      // If anything can't be measured, the CSS has sensible fallbacks
    }
  }

  const open = () => {
    if (opening) {
      advance() // second tap: skip the rest of the animation
      return
    }
    const reduced = prefersReducedMotion()
    // With reduced motion the letter does not travel: it simply is where the trip would
    // have ended (the animations have no duration, see the end of RoyalInvitation.css),
    // so the same measurements are used. The reading pause is the same as ever.
    planLetterFlight()
    setPhase('opening')
    timer.current = setTimeout(beginReading, reduced ? REDUCED_SETTLE_MS : SETTLE_MS)
  }

  return (
    <>
    {/* Velvet backdrop. A sibling of the section (not inside it) because the section's
        enter animation would otherwise stop it covering the whole window. */}
    <div className="invitation-velvet" data-state={phase} style={timingVars} aria-hidden="true">
      <div className="invitation-velvet__cloth" />
      {/* Lamplight that gathers on the letter as it comes forward */}
      <div className="invitation-velvet__spot" />
    </div>
    <section className="invitation screen-enter" data-state={phase} style={timingVars} ref={rootRef}>
      {/* A fine gold frame around the whole screen, like a printed border */}
      <div className="invitation__frame" aria-hidden="true" ref={frameRef}>
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="invitation__inner">
        {/* Letterhead: the crest sits on the frame line, the institution's name beneath it */}
        <div className="invitation__letterhead" ref={letterheadRef}>
          <Crown className="invitation__crest" />
          <p className="label invitation__eyebrow">{invitation.eyebrow}</p>
        </div>

        <div className="invitation__body">
          {/* The envelope is decorative. Tapping it is a convenience for touch and mouse;
              the real button below does the same thing for keyboard and screen readers. */}
          <div className="invitation__stage" ref={stageRef}>
            <Petals />
            <BotanicalsBack />
            <div className="envelope" onClick={open} aria-hidden="true">
              {/* Back of the envelope: the patterned lining you see once the flap lifts */}
              <div className="envelope__lining" />

              {/* The letter waits inside, behind the front of the envelope */}
              {/* Its shadow, which stays invisible while the letter is inside and grows as it
                  is lifted out: the further from the paper, the longer and softer */}
              <div className="envelope__letter-shadow" />
              <div className="envelope__letter" ref={letterRef}>
                <LetterSheet />
              </div>

              {/* Front of the envelope: two side flaps, then the bottom flap on top of them.
                  Each is a wrapper (casts the shadow) around a shape (the clipped paper). */}
              {/* Shade where the letter goes into the envelope, so it reads as sitting inside */}
              <div className="envelope__pocket" />

              <div className="envelope__panel envelope__panel--left">
                <div className="envelope__shape" />
              </div>
              <div className="envelope__panel envelope__panel--right">
                <div className="envelope__shape" />
              </div>
              <div className="envelope__panel envelope__panel--bottom">
                <div className="envelope__shape" />
              </div>
              <div className="envelope__rim" />
              <p className="envelope__for">{invitation.envelopeLabel}</p>

              {/* The top flap has two faces: outer paper with a gilded edge, and the lining
                  on its underside, which shows once it swings open. */}
              <div className="envelope__flap">
                <div className="envelope__flap-face envelope__flap-face--outer">
                  <div className="envelope__shape" />
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
                    <polyline className="envelope__gild" points="0,0 50,100 100,0" />
                    <polyline className="envelope__keyline" points="2.55,0 50,95 97.45,0" />
                  </svg>
                  {/* The top half of the broken seal: it is stuck to the flap, so it lifts with it */}
                  {opening && <WaxSealUpper className="envelope__seal-upper" />}
                </div>
                <div className="envelope__flap-face envelope__flap-face--inner">
                  <div className="envelope__shape" />
                  {/* (No gilded edge on this face: the inside of the envelope is one plain
                      burgundy surface, so the flap's lining carries on from the body's.) */}
                </div>
              </div>

              <WaxSeal className="envelope__seal" breaking={opening} />
            </div>
            <BotanicalsFront />
          </div>

          <h1 id="screen-title" className="invitation__title">
            <span className="invitation__title-lead">{titleLead}</span>{' '}
            <span className="invitation__title-main">{titleMain}</span>
          </h1>
          <Ornament className="invitation__ornament" />
          <p className="invitation__teaser">{invitation.teaser}</p>
        </div>

        <button type="button" className="btn invitation__cta" onClick={open}>
          {screen.cta}
        </button>

        <p className="visually-hidden" role="status">
          {opening ? invitation.openingStatus : ''}
        </p>
      </div>
    </section>
    </>
  )
}
