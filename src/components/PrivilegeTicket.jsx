import { privileges } from '../data/birthdayContent'

// One privilege, drawn as a ticket: the promise on the main part, and below a perforation
// the terms and the Claim button.
//
// The button is a real <button> and stays in place after it is pressed: it turns into the
// CLAIMED stamp (aria-pressed becomes true), keeps keyboard focus, and later presses do nothing.
// "Claim" and the stamp share one grid cell, and so do the two versions of the terms, so the
// card is exactly the same height before and after. The version that is not showing is
// visibility:hidden, so screen readers only meet one of them.
export default function PrivilegeTicket({ item, numeral, Icon, claimed, onClaim }) {
  return (
    <article className={`privileges__ticket${claimed ? ' is-claimed' : ''}`}>
      <div className="privileges__main">
        <div className="privileges__head">
          <span className="privileges__no" aria-hidden="true">
            No. {numeral}
          </span>
          <span className="privileges__icon" aria-hidden="true">
            <Icon size={18} strokeWidth={1.6} />
          </span>
        </div>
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
          aria-label={`${claimed ? 'Claimed' : 'Claim'} ${item.title}`}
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
