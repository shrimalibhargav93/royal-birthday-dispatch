import { invitation, screens } from '../data/birthdayContent'
import Crown from './Crown'
import Ornament from './Ornament'
import './LetterSheet.css'

// The letter that slides out of the envelope: the same stationery family, but quieter
// than the envelope. Everything is decoration around four lines of text.
// (All of its measurements scale with --u, see LetterSheet.css, so it can be drawn at
// whatever size the screen allows and still look the same.)

// A small curl and diamond for each corner of the border. One drawing, flipped for the
// other three corners in CSS.
function Corner({ position }) {
  return (
    <svg className={`letter__corner letter__corner--${position}`} viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M3 19C3 10 10 3 19 3" strokeWidth=".9" />
      <path d="M5.5 11C6.5 8 8 6.5 11 5.5" strokeWidth=".6" />
      <path d="M7.2 4.2l2.6 2.6-2.6 2.6-2.6-2.6Z" fill="currentColor" stroke="none" />
      <circle cx="3" cy="19.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="3" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function LetterSheet() {
  const heading = screens[0].title

  return (
    <>
      {/* Paper: an embossed damask pressed into it, a faint peacock feather in the
          corner, the folds, and the edge of the sheet */}
      <span className="letter__damask letter__damask--lit" />
      <span className="letter__damask letter__damask--shade" />
      <span className="letter__feather" />
      <span className="letter__edge" />
      <span className="letter__border letter__border--outer" />
      <span className="letter__border letter__border--inner" />
      <Corner position="tl" />
      <Corner position="tr" />
      <Corner position="bl" />
      <Corner position="br" />

      <div className="letter__content">
        <Crown className="letter__crest" />
        <p className="letter__institution">{invitation.eyebrow}</p>
        <Ornament className="letter__rule" />
        <h2 className="letter__heading">{heading}</h2>
        <p className="letter__salutation">{invitation.salutation}</p>
        <p className="letter__body">{invitation.letterBody}</p>
      </div>
    </>
  )
}
