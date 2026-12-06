import { useState } from 'react'
import { Ear, Headphones, PartyPopper, Compass, ScrollText } from 'lucide-react'
import { privileges } from '../data/birthdayContent'
import ScreenFrame from './ScreenFrame'
import Ornament from './Ornament'
import PrivilegeTicket from './PrivilegeTicket'
import WishPass from './WishPass'
import './PrivilegeCards.css'

// Screen 4: Royal Privileges.
// Five tickets Her Ladyship can claim one by one, then the Royal Wish Pass.
// The counter is only a status line: nothing is locked behind it, and the Wish Pass and the
// bottom button never wait for it. Claims live in this component, so they start again if the
// screen is left and revisited.
const ICONS = { gossip: Ear, music: Headphones, fun: PartyPopper, geography: Compass, petitioner: ScrollText }
const NUMERALS = ['I', 'II', 'III', 'IV', 'V']

export default function PrivilegeCards() {
  const [claimed, setClaimed] = useState(() => new Set())
  const total = privileges.items.length
  const count = claimed.size
  const all = count === total

  // Claiming is idempotent: a second press on a claimed card changes nothing.
  const claim = (id) =>
    setClaimed((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })

  return (
    <ScreenFrame
      screenId="privileges"
      className="privileges"
      paperClassName="privileges__page"
      titleClassName="screen-title privileges__title"
    >
      <p className="privileges__intro">{privileges.intro}</p>

      <div className="privileges__counter" role="status">
        <div className="privileges__segments" aria-hidden="true">
          {privileges.items.map((item) => (
            <span key={item.id} className={`privileges__segment${claimed.has(item.id) ? ' is-on' : ''}`} />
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
              Icon={ICONS[item.id]}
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
