import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ChevronLeft } from 'lucide-react'
import { screens } from './data/birthdayContent'
import ProgressSeals from './components/ProgressSeals'
import RoyalInvitation from './components/RoyalInvitation'
import BirthdayProclamation from './components/BirthdayProclamation'
import JanuaryDossier from './components/JanuaryDossier'
import PrivilegeCards from './components/PrivilegeCards'
import BirthdayCelebration from './components/BirthdayCelebration'
import ClosingDispatch from './components/ClosingDispatch'
import { prefersReducedMotion } from './utils/prefersReducedMotion'
import { NAV_LEAVE_MS, NAV_SETTLE_MS, NAV_REDUCED_FADE_MS, NAV_VT_GUARD_MS, navTimingVars } from './utils/navTiming'

// Maps each screen id in birthdayContent.js to its component.
const views = {
  invitation: RoyalInvitation,
  announcement: BirthdayProclamation,
  dossier: JanuaryDossier,
  privileges: PrivilegeCards,
  celebration: BirthdayCelebration,
  closing: ClosingDispatch,
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState('fwd') // which way the last move went: 'fwd' or 'back'
  const [phase, setPhase] = useState('idle') // 'idle', 'leave' (old screen going), 'enter' (new screen arriving)
  const [moved, setMoved] = useState(false) // true once she has moved at least once
  const [entry, setEntry] = useState('') // how the current screen arrived: 'vt' (view transition) or 'seq' (leave, then enter)
  // Claimed privileges (Screen 4) live here, so they survive leaving the screen and coming back.
  // Screen 5 keeps its own state on purpose: its candles start again each visit.
  const [claimed, setClaimed] = useState(() => new Set())
  const mainRef = useRef(null)
  const previousIndex = useRef(index)
  const busy = useRef(false)
  const timers = useRef([])

  const screen = screens[index]
  const View = views[screen.id]
  const isFirst = index === 0

  const hasFooter = (s) => Boolean(s?.cta && !s.ownCta)

  // When the screen changes: jump to the top and move focus to the new screen,
  // so keyboard and screen-reader users land at its start. (Skipped on first load.)
  useEffect(() => {
    if (previousIndex.current !== index) {
      previousIndex.current = index
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [index])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  // One move, in either direction. While it runs, further taps are ignored (busy), so a double
  // tap never skips a screen. The old screen is inert while it leaves, so nothing on it can be
  // pressed half-way out.
  const go = useCallback(
    (to) => {
      if (busy.current || to < 0 || to >= screens.length || to === index) return
      busy.current = true
      const direction = to > index ? 'fwd' : 'back'
      const arrive = (settleMs) => {
        setDir(direction)
        setIndex(to)
        setMoved(true)
        setEntry('seq')
        setPhase('enter')
        later(() => {
          setPhase('idle')
          busy.current = false
        }, settleMs)
      }
      // Straight in, with no leave step, when: she prefers reduced motion (the new screen just
      // fades in), the tab is hidden (animations would not run), or this is Screen 1, which has
      // already cleared its own velvet.
      if (prefersReducedMotion()) return arrive(NAV_REDUCED_FADE_MS)
      if (document.hidden || index === 0) return arrive(NAV_SETTLE_MS - NAV_LEAVE_MS)

      // Where the browser supports View Transitions, the old and new screens overlap: the old one
      // lifts and fades while the new one rises, and the page is never empty (animations.css).
      // Arriving at Screen 1 always takes the plain path below, so its own opening is untouched.
      if (to !== 0 && 'startViewTransition' in document) {
        const root = document.documentElement
        root.dataset.nav = direction
        let safety = 0
        const release = () => {
          clearTimeout(safety)
          if (!busy.current) return
          delete root.dataset.nav
          busy.current = false
        }
        let vt
        try {
          vt = document.startViewTransition(() => {
            // flushSync: the new screen must be in the page before the browser looks at it
            flushSync(() => {
              setDir(direction)
              setIndex(to)
              setMoved(true)
              setEntry('vt')
              setPhase('idle')
            })
            window.scrollTo(0, 0)
            mainRef.current?.focus({ preventScroll: true })
          })
        } catch {
          delete root.dataset.nav
          vt = null
        }
        if (vt) {
          vt.finished.then(release, release)
          // Never leave taps blocked: if the browser does not report the end, stop it ourselves.
          safety = setTimeout(() => {
            vt.skipTransition?.()
            release()
          }, NAV_VT_GUARD_MS)
          return
        }
      }
      setDir(direction)
      setPhase('leave')
      later(() => arrive(NAV_SETTLE_MS - NAV_LEAVE_MS), NAV_LEAVE_MS)
    },
    [index],
  )

  const goNext = () => go(index + 1)
  const goBack = () => go(index - 1)

  // Only the privileges screen is given the shared claims.
  const viewProps =
    screen.id === 'privileges'
      ? { claimed, onClaim: (id) => setClaimed((prev) => (prev.has(id) ? prev : new Set(prev).add(id))) }
      : null

  // The sticky bar leaves with the old screen when the next screen has no bar (Screen 6).
  const barLeaving = phase === 'leave' && dir === 'fwd' && !hasFooter(screens[index + 1])

  return (
    <div className="app" style={navTimingVars}>
      <header className="app-header">
        {isFirst ? (
          <span aria-hidden="true" />
        ) : (
          <button type="button" className="icon-btn" onClick={goBack} aria-label="Go back">
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
        )}
        <ProgressSeals current={index} total={screens.length} />
        <span aria-hidden="true" />
      </header>

      {/* key remounts the screen on change, which replays its enter animation */}
      <main
        className="app-main"
        ref={mainRef}
        tabIndex={-1}
        aria-labelledby="screen-title"
        data-phase={phase}
        data-dir={dir}
        data-moved={moved ? '' : undefined}
        data-entry={entry || undefined}
        data-first={isFirst ? '' : undefined}
        inert={phase === 'leave'}
      >
        <View key={screen.id} onNext={goNext} {...viewProps} />
      </main>

      {hasFooter(screen) && (
        <footer className={`app-footer${barLeaving ? ' app-footer--leaving' : ''}`}>
          <button type="button" className="btn btn--primary btn--block" onClick={goNext}>
            {/* the key replays a short fade when the label changes */}
            <span key={screen.cta} className="btn__label">
              {screen.cta}
            </span>
          </button>
        </footer>
      )}
    </div>
  )
}
