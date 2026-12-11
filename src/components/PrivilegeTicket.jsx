import { useId } from 'react'
import { privileges } from '../data/birthdayContent'
import { FoilGradient, Guilloche, rosettePath } from './Ornaments'

// One privilege, drawn as a ticket: the promise on the main part, and below a perforation
// the terms and the Claim button.
//
// The button is a real <button> and stays in place after it is pressed: it turns into the
// CLAIMED stamp (aria-pressed becomes true), keeps keyboard focus, and later presses do nothing.
// "Claim" and the stamp share one grid cell, and so do the two versions of the terms, so the
// card is exactly the same height before and after. The version that is not showing is
// visibility:hidden, so screen readers only meet one of them.
//
// The emblem on the left is a scalloped medal with the privilege's own engraving, a
// jewel colour of its own (--accent, set by the caller) and a Roman numeral plate. When the
// ticket is claimed, the medal turns to gold (a gold layer fades in over the coloured one).
function Medal({ Glyph, numeral }) {
  const foil = useId()
  return (
    <svg className="privileges__medal" viewBox="0 0 74 86" aria-hidden="true" focusable="false">
      <defs>
        <FoilGradient id={foil} />
      </defs>
      <path className="medal__disc" d={rosettePath(37, 37, 33, 20, 3.4)} />
      <path className="medal__gold" d={rosettePath(37, 37, 33, 20, 3.4)} fill={`url(#${foil})`} />
      <path className="medal__rim" d={rosettePath(37, 37, 33, 20, 3.4)} fill="none" />
      <circle className="medal__ring" cx="37" cy="37" r="26.5" fill="none" />
      <circle className="medal__dots" cx="37" cy="37" r="24" fill="none" strokeDasharray="1 2.6" />
      <circle className="medal__gem" cx="37" cy="9.5" r="1.9" />
      <Glyph className="medal__glyph" x="22" y="22" width="30" height="30" />
      <rect className="medal__plate" x="21.5" y="66" width="31" height="16" rx="2" />
      <text className="medal__numeral" x="37" y="78" textAnchor="middle">
        {numeral}
      </text>
    </svg>
  )
}

export default function PrivilegeTicket({ item, numeral, Glyph, accent, claimed, onClaim }) {
  return (
    <article className={`privileges__ticket${claimed ? ' is-claimed' : ''}`} style={{ '--accent': accent }}>
      <span className="privileges__band" aria-hidden="true">
        <Guilloche color="var(--gold)" opacity={0.38} />
      </span>
      <div className="privileges__main">
        <Medal Glyph={Glyph} numeral={numeral} />
        <h2 className="privileges__name">{item.title}</h2>
        <p className="privileges__promise">{item.promise}</p>
      </div>

      <div className="privileges__stub">
        <p className="privileges__terms">
          <span className="privileges__terms-pending">{privileges.termsPending}</span>
          <span className="privileges__terms-actual">
            <span className="privileges__terms-label">{privileges.termsLabel}</span> {item.terms}
          </span>
        </p>

        <button
          type="button"
          className="privileges__btn"
          aria-pressed={claimed}
          aria-label={`Claim ${item.title}`}
          onClick={claimed ? undefined : onClaim}
        >
          <span className="privileges__btn-label">{privileges.claim}</span>
          <span className="privileges__stamp" aria-hidden="true">
            {privileges.stamp}
          </span>
        </button>
      </div>
    </article>
  )
}
