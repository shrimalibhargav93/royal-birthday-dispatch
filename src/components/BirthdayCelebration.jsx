import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Flame, Wind } from 'lucide-react'
import confetti from 'canvas-confetti'
import { celebration } from '../data/birthdayContent'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import ScreenFrame from './ScreenFrame'
import CelebrationCake, { Garland } from './CelebrationCake'
import { Hangers, SideVines, StageFlora } from './CelebrationDecor'
import { Vine } from './Ornaments'
import './BirthdayCelebration.css'

// Screen 5: The Birthday Celebration.
//
// A lit cake. She blows the candles out (the button, or a tap on the cake) and the sequence runs:
//   0 ms      candles go out left to right, smoke rises
//   850 ms    a short pause: the room dims
//   1500 ms   confetti, the bunting swings, the glow blooms, the message appears
// "Light them again" puts the screen back exactly as it first was, so it can be repeated.
//
// Nothing here is needed to move on: the sticky "On to the final dispatch" button belongs to the
// App, is always there, and never waits for any of this.
//
// phase: lit -> snuff -> hush -> celebrate -> relight -> lit ...
//   lit        candles burning, prompt and "Blow out the candles" showing
//   snuff      candles going out
//   hush       the pause, room dimmed
//   celebrate  confetti, message showing, the same button now reads "Light them again"
//   relight    candles lighting up again; presses are ignored until it finishes
const TIMING = { hush: 850, celebrate: 1500, relight: 800, scrollAfter: 160 }

const CONFETTI_COLOURS = ['#D8BD83', '#F5EBDD', '#A77B7E', '#9a4f68', '#F1DFAE', '#3fb0a8', '#b24b6e']
const CONFETTI_SHAPES = ['square', 'square', 'circle', 'star']

export default function BirthdayCelebration() {
  const [phase, setPhase] = useState('lit')
  const [replayed, setReplayed] = useState(false) // true once she has lit them again
  const phaseRef = useRef('lit') // read by handlers, so they never see an old value
  const timers = useRef([])
  const canvasRef = useRef(null)
  const fireRef = useRef(null)
  const buttonRef = useRef(null)
  const fxRef = useRef(null)

  const go = useCallback((next) => {
    phaseRef.current = next
    setPhase(next)
  }, [])

  // Every pending step of a sequence goes through here, so a replay (or leaving the screen)
  // can cancel all of them and nothing from an earlier run can fire late.
  const later = useCallback((fn, ms) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])

  const stopEverything = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
    fireRef.current?.reset() // removes any confetti still in the air
  }, [])

  // The dim and the confetti fill the screen down to the sticky bar, so the bar and its button
  // are never dimmed or covered. (They live outside the screen element, see the note at the bottom.)
  const fitEffects = useCallback(() => {
    const footer = document.querySelector('.app-footer')
    fxRef.current?.style.setProperty('--fx-bottom', `${footer ? footer.offsetHeight : 0}px`)
  }, [])

  // The confetti draws on our own canvas: it never takes taps (CSS) and sits behind the sticky button.
  useEffect(() => {
    fitEffects() // size the effects layer first, so the canvas starts at the right size
    const fire = confetti.create(canvasRef.current, {
      resize: true,
      useWorker: false,
      disableForReducedMotion: true,
    })
    fireRef.current = fire
    return () => {
      stopEverything()
      fireRef.current = null
    }
  }, [fitEffects, stopEverything])

  // After the message appears, scroll just far enough that the whole message and the button
  // clear the sticky bar (or, if it is too long for that, so that its start is at the top). (Instant, not animated, when reduced motion is on.)
  const revealMessage = useCallback(() => {
    later(() => {
      const button = buttonRef.current
      if (!button) return
      const footer = document.querySelector('.app-footer')
      const limit = (footer ? footer.getBoundingClientRect().top : window.innerHeight - 96) - 20
      let overshoot = button.getBoundingClientRect().bottom - limit
      // The message is four paragraphs long. On a short phone it cannot all fit above the
      // bar, so never scroll past the start of it: she reads it from the top.
      const start = document.querySelector('.celebration__rule')
      if (start) overshoot = Math.min(overshoot, start.getBoundingClientRect().top - 16)
      if (overshoot > 0) {
        window.scrollBy({ top: overshoot, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      }
    }, TIMING.scrollAfter)
  }, [later])

  const burst = useCallback(() => {
    const fire = fireRef.current
    if (!fire) return
    const base = { colors: CONFETTI_COLOURS, shapes: CONFETTI_SHAPES, ticks: 190, disableForReducedMotion: true }
    // two cannons from the lower corners...
    fire({ ...base, particleCount: 42, angle: 62, spread: 58, startVelocity: 54, gravity: 0.95, origin: { x: 0.04, y: 0.88 } })
    fire({ ...base, particleCount: 42, angle: 118, spread: 58, startVelocity: 54, gravity: 0.95, origin: { x: 0.96, y: 0.88 } })
    // ...then two light showers from the top
    const shower = { ...base, particleCount: 26, angle: 90, spread: 130, startVelocity: 16, gravity: 0.6, decay: 0.94, scalar: 0.9, ticks: 260 }
    later(() => fireRef.current?.({ ...shower, origin: { x: 0.35, y: -0.05 } }), 380)
    later(() => fireRef.current?.({ ...shower, origin: { x: 0.68, y: -0.05 } }), 820)
  }, [later])

  const blowOut = useCallback(() => {
    if (phaseRef.current !== 'lit') return
    stopEverything()
    fitEffects()
    if (prefersReducedMotion()) {
      // no movement: the candles are simply out and the message is there
      go('celebrate')
      revealMessage()
      return
    }
    go('snuff')
    later(() => go('hush'), TIMING.hush)
    later(() => {
      go('celebrate')
      burst()
      revealMessage()
    }, TIMING.celebrate)
  }, [burst, fitEffects, go, later, revealMessage, stopEverything])

  const lightAgain = useCallback(() => {
    if (phaseRef.current !== 'celebrate') return
    stopEverything()
    setReplayed(true)
    if (prefersReducedMotion()) {
      go('lit')
      return
    }
    go('relight')
    later(() => go('lit'), TIMING.relight)
  }, [go, later, stopEverything])

  const celebrating = phase === 'celebrate'
  const busy = phase === 'snuff' || phase === 'hush' || phase === 'relight'
  const cakeState = phase === 'relight' ? 'relight' : phase === 'lit' ? (replayed ? 'lit' : 'intro') : 'out'
  const Icon = celebrating ? Flame : Wind

  return (
    <ScreenFrame
      screenId="celebration"
      className="celebration"
      paperClassName="celebration__page"
      titleClassName="screen-title celebration__title"
      lead={
        <>
          <Hangers className="celebration__hangers" />
          <SideVines />
          <Garland className={`celebration__garland${celebrating ? ' is-swinging' : ''}`} />
        </>
      }
    >
      <div className="celebration__root" data-phase={phase}>
        <p className="celebration__intro">{celebration.intro}</p>

        {/* a tap on the cake does the same as the button (a bonus for fingers; the button is the real control) */}
        <div className="celebration__stage" onClick={phase === 'lit' ? blowOut : undefined}>
          <div className="celebration__table" aria-hidden="true" />
          <CelebrationCake state={cakeState} />
          <StageFlora />
        </div>

        <div className="celebration__message" aria-live="polite">
          {celebrating && (
            <div className="celebration__message-in">
              <Vine className="celebration__rule" w={220} h={30} />
              <h2 className="celebration__heading">{celebration.heading}</h2>
              {celebration.body.map((text, i) => (
                <p
                  className={`celebration__body${i === celebration.body.length - 1 ? ' celebration__body--last' : ''}`}
                  key={i}
                  style={{ '--i': i }}
                >
                  {text}
                </p>
              ))}
              <p className="celebration__note">{celebration.note}</p>
            </div>
          )}
          {phase === 'lit' && replayed && <span className="visually-hidden">{celebration.relit}</span>}
        </div>

        {!celebrating && <p className="celebration__prompt">{celebration.prompt}</p>}

        {/* one button for the whole screen: it keeps keyboard focus through every change */}
        <button
          ref={buttonRef}
          type="button"
          className={`celebration__btn${celebrating ? ' celebration__btn--again' : ''}`}
          aria-disabled={busy ? 'true' : undefined}
          onClick={celebrating ? lightAgain : blowOut}
        >
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
          {celebrating ? celebration.again : celebration.blow}
        </button>

      </div>

      {/* The effects are drawn into <body>, not here: the screen's entrance animation leaves this element
          as the containing block for anything position:fixed, which would shrink them to the page column.
          Both ignore taps and are hidden from assistive technology. */}
      {createPortal(
        <div ref={fxRef} className="celebration__fx" data-phase={phase} aria-hidden="true">
          <div className="celebration__dim" />
          <canvas ref={canvasRef} className="celebration__confetti" />
        </div>,
        document.body,
      )}
    </ScreenFrame>
  )
}
