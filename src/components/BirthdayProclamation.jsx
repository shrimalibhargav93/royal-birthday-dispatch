import { announcement } from '../data/birthdayContent'
import ScreenFrame from './ScreenFrame'
import { Crest, DateMedallion, Vine } from './Ornaments'
import WaxSeal from './WaxSeal'
import CornerOrnament from './CornerOrnament'
import featherB from '../assets/feather-b.webp'
import carnationA from '../assets/carnation-a.webp'
import carnationB from '../assets/carnation-b.webp'
import gypsophila from '../assets/gypsophila.webp'
import petal from '../assets/petal-2.webp'
import './Announcement.css'

// Screen 2: The Birthday Announcement.
// One parchment sheet with a wax seal on its lower edge. The crest (crown, crossed peacock
// feathers, silk bow) heads it and the date sits in a berry medallion. The sheet's size and type scale
// with the height of the screen (see Announcement.css), so it fills a short phone and
// stays composed on a tall one. Small carnation posies sit in the lower corners. The "Read the gossip" button is the app's own footer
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
          <Crest className="announcement__crest" />
        </>
      }
    >
      <p className="announcement__intro">{a.intro}</p>

      {/* The date is drawn as a medallion (decoration). Screen readers get it as plain words. */}
      <p className="announcement__date">
        <span className="visually-hidden">
          {a.day} {a.month}
        </span>
        <DateMedallion className="announcement__medallion" day={a.day} month={a.month} />
      </p>

      <p className="announcement__statement">{a.statement}</p>

      <Vine className="announcement__vine" w={260} h={30} />

      <p className="announcement__note">
        {a.noteLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      <p className="announcement__aside">{a.aside}</p>

      {/* Two small posies tucked into the lower corners of the sheet: decoration, not read out.
          Each is drawn a little differently, so the pair does not look copied. */}
      <span className="announcement__posy announcement__posy--l" aria-hidden="true">
        <img className="posy__gyp" src={gypsophila} width="620" height="509" alt="" decoding="async" draggable="false" />
        <img className="posy__bloom posy__bloom--a" src={carnationB} width="480" height="521" alt="" decoding="async" draggable="false" />
        <img className="posy__bloom posy__bloom--b" src={carnationA} width="480" height="471" alt="" decoding="async" draggable="false" />
        <img className="posy__petal" src={petal} width="60" height="60" alt="" decoding="async" draggable="false" />
      </span>
      <span className="announcement__posy announcement__posy--r" aria-hidden="true">
        <img className="posy__gyp" src={gypsophila} width="620" height="509" alt="" decoding="async" draggable="false" />
        <img className="posy__bloom posy__bloom--a" src={carnationA} width="480" height="471" alt="" decoding="async" draggable="false" />
      </span>

      <WaxSeal className="announcement__seal" />
    </ScreenFrame>
  )
}
