import { useId } from 'react'
import { privileges } from '../data/birthdayContent'
import ScreenFrame from './ScreenFrame'
import Ornament from './Ornament'
import { Crest, FoilGradient, rosettePath } from './Ornaments'
import { GlyphCompass, GlyphFun, GlyphGossip, GlyphMusic, GlyphRegister } from './Glyphs'
import PrivilegeTicket from './PrivilegeTicket'
import WishPass from './WishPass'
import './PrivilegeCards.css'

// Screen 4: Royal Privileges.
// Five tickets Her Ladyship can claim one by one, then the Royal Wish Pass.
// The counter is only a status line: nothing is locked behind it, and the Wish Pass and the
// bottom button never wait for it. The claims live in App, so they are still there when she
// goes on and comes back.
const GLYPHS = { gossip: GlyphGossip, music: GlyphMusic, fun: GlyphFun, geography: GlyphCompass, petitioner: GlyphRegister }
// Each emblem has a jewel colour of its own while it waits. Claiming turns every one to gold.
const ACCENTS = { gossip: '#c0577c', music: '#3fb0a8', fun: '#f0c6c8', geography: '#6fbf8a', petitioner: '#d08a55' }
const NUMERALS = ['I', 'II', 'III', 'IV', 'V']

// A progress rosette for the counter: an outline while unclaimed, gold once claimed
function CounterRosette({ on }) {
  const foil = useId()
  return (
    <svg className={`privileges__rosette${on ? ' is-on' : ''}`} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <FoilGradient id={foil} />
      </defs>
      <path className="rosette__gold" d={rosettePath(20, 20, 17, 18, 3)} fill={`url(#${foil})`} />
      <path className="rosette__edge" d={rosettePath(20, 20, 17, 18, 3)} fill="none" />
      <circle className="rosette__ring" cx="20" cy="20" r="11.5" fill="none" />
      <path className="rosette__gem" d="M20 15.5l3 4.5-3 4.5-3-4.5Z" />
    </svg>
  )
}

export default function PrivilegeCards({ claimed, onClaim }) {
  const total = privileges.items.length
  const count = claimed.size
  const all = count === total

  // Claiming is idempotent: a second press on a claimed card changes nothing (App ignores it).
  const claim = onClaim

  return (
    <ScreenFrame
      screenId="privileges"
      className="privileges"
      paperClassName="privileges__page"
      titleClassName="screen-title privileges__title"
      lead={<Crest className="privileges__crest" paper="var(--bg)" barb="var(--gold)" ring="var(--champagne)" />}
    >
      <p className="privileges__intro">{privileges.intro}</p>

      <div className="privileges__counter" role="status">
        <div className="privileges__segments" aria-hidden="true">
          {privileges.items.map((item) => (
            <CounterRosette key={item.id} on={claimed.has(item.id)} />
          ))}
        </div>
        <p className="privileges__count">
          {all ? privileges.counter.allClaimed : `${privileges.counter.prefix} ${count} ${privileges.counter.of}`}
        </p>
        <p className="privileges__count-note">{all ? privileges.counter.allNote : null}</p>
      </div>

      <ul className="privileges__list" role="list">
        {privileges.items.map((item, i) => (
          <li key={item.id}>
            <PrivilegeTicket
              item={item}
              numeral={NUMERALS[i]}
              Glyph={GLYPHS[item.id]}
              accent={ACCENTS[item.id]}
              claimed={claimed.has(item.id)}
              onClaim={() => claim(item.id)}
            />
          </li>
        ))}
      </ul>

      <div className="privileges__transition">
        <Ornament className="privileges__ornament" />
        <p>{privileges.transition}</p>
      </div>

      <WishPass />
    </ScreenFrame>
  )
}
