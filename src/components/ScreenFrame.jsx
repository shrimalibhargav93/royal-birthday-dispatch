import { screens } from '../data/birthdayContent'

// Shared wrapper for every screen: the title lookup and the enter animation.
// Each screen can still style its own content freely inside it.
//
// Optional, for screens that need their own look (all default to the original markup):
//   className       extra class on the outer section
//   paperClassName  replaces "paper" on the card
//   titleClassName  replaces "screen-title" on the heading
//   lead            something drawn inside the card, before the heading
export default function ScreenFrame({
  screenId,
  children,
  className = '',
  paperClassName = 'paper',
  titleClassName = 'screen-title',
  lead = null,
}) {
  const screen = screens.find((s) => s.id === screenId)

  return (
    <section className={`screen-enter${className ? ` ${className}` : ''}`}>
      <div className={paperClassName}>
        {lead}
        <h1 id="screen-title" className={titleClassName}>
          {screen.title}
        </h1>
        {children}
      </div>
    </section>
  )
}
