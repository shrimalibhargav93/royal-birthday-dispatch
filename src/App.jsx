import { useEffect, useRef, useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { screens } from './data/birthdayContent'
import ProgressSeals from './components/ProgressSeals'
import RoyalInvitation from './components/RoyalInvitation'
import BirthdayProclamation from './components/BirthdayProclamation'
import JanuaryDossier from './components/JanuaryDossier'
import PrivilegeCards from './components/PrivilegeCards'
import BirthdayCelebration from './components/BirthdayCelebration'
import ClosingDispatch from './components/ClosingDispatch'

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
  const mainRef = useRef(null)
  const previousIndex = useRef(index)

  const screen = screens[index]
  const View = views[screen.id]
  const isFirst = index === 0

  // When the screen changes: jump to the top and move focus to the new screen,
  // so keyboard and screen-reader users land at its start. (Skipped on first load.)
  useEffect(() => {
    if (previousIndex.current !== index) {
      previousIndex.current = index
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [index])

  const goNext = () => setIndex((i) => Math.min(i + 1, screens.length - 1))
  const goBack = () => setIndex((i) => Math.max(i - 1, 0))

  return (
    <div className="app">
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
      >
        <View key={screen.id} onNext={goNext} />
      </main>

      {screen.cta && !screen.ownCta && (
        <footer className="app-footer">
          <button type="button" className="btn btn--primary btn--block" onClick={goNext}>
            {screen.cta}
          </button>
        </footer>
      )}
    </div>
  )
}
