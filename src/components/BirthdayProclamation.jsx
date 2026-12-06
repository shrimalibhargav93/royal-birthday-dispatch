import { announcement } from '../data/birthdayContent'
import ScreenFrame from './ScreenFrame'
import Crown from './Crown'
import WaxSeal from './WaxSeal'
import CornerOrnament from './CornerOrnament'
import featherB from '../assets/feather-b.webp'
import './Announcement.css'

// Screen 2: The Birthday Announcement.
// One parchment sheet with a wax seal on its lower edge. The sheet's size and type scale
// with the height of the screen (see Announcement.css), so it fills a short phone and
// stays composed on a tall one. The "Read the gossip" button is the app's own footer
// button, so it is never part of this layout and never covered by it.
export default function BirthdayProclamation() {
  const a = announcement

  return (
    <ScreenFrame
      screenId="announcement"
      className="announcement"
      paperClassName="announcement__sheet"
      titleClassName="announcement__label"
      lead={
        <>
          {/* Decoration: a feather tucked behind the top-right corner, the double border
              and its corners, the seal. None of it is read out. */}
          <img className="announcement__feather" src={featherB} width="325" height="520" alt="" decoding="async" draggable="false" />
          <span className="announcement__border announcement__border--outer" aria-hidden="true" />
          <span className="announcement__border announcement__border--inner" aria-hidden="true" />
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />
          <Crown className="announcement__crest" />
        </>
      }
    >
      <p className="announcement__intro">{a.intro}</p>

      <p className="announcement__date">
        <span className="announcement__day">{a.day}</span>
        <span className="announcement__month">{a.month}</span>
      </p>

      <p className="announcement__statement">{a.statement}</p>

      <p className="announcement__note">
        {a.noteLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      <p className="announcement__aside">{a.aside}</p>

      <WaxSeal className="announcement__seal" />
    </ScreenFrame>
  )
}
