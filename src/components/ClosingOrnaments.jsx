import { Blossom, Leaf } from './Ornaments'

// Small drawings for Screen 6, the Letter to Starlight. They are decoration only (aria-hidden),
// kept apart from ClosingDispatch.jsx so that file stays about structure, copy and the reveal.
// HER is Her Ladyship's star in the Observer's Mark space (76 x 56); the arcs and the day ring
// are centred on it and follow the mark's own geometry. The mark itself is not touched.

// Three fine arcs around Her Ladyship's star, in the mark's own 76 x 56 space
const HER = [58, 18]
const pt = (r, deg) => {
  const a = (deg * Math.PI) / 180
  return [+(HER[0] + r * Math.cos(a)).toFixed(2), +(HER[1] + r * Math.sin(a)).toFixed(2)]
}
const arc = (r, from, to) => {
  const [x1, y1] = pt(r, from)
  const [x2, y2] = pt(r, to)
  const sweep = (((to - from) % 360) + 360) % 360
  return `M${x1} ${y1} A${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${x2} ${y2}`
}
const ARCS = [
  { r: 23, from: 150, to: 300, width: 0.42, opacity: 0.46, dotR: 0.7, dotOpacity: 0.7 },
  { r: 30, from: 318, to: 62, width: 0.38, opacity: 0.3, dotR: 0.8, dotOpacity: 0.6 },
  { r: 37, from: 196, to: 250, width: 0.34, opacity: 0.2, dotR: 0.6, dotOpacity: 0.5 },
]

export function Arcs() {
  return (
    <svg className="closing__arcs" viewBox="0 0 76 56" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#b9a06b" strokeLinecap="round">
        {ARCS.map((a) => (
          <path key={a.r} d={arc(a.r, a.from, a.to)} strokeWidth={a.width} opacity={a.opacity} />
        ))}
      </g>
      <g fill="#b9a06b">
        {ARCS.map((a) => {
          const [x, y] = pt(a.r, a.to)
          return <circle key={a.r} cx={x} cy={y} r={a.dotR} opacity={a.dotOpacity} />
        })}
      </g>
    </svg>
  )
}


// A floral spray that hugs a top corner of the letter (the other corner is this one, mirrored)
export function Spray({ flip }) {
  return (
    <svg className={`closing__spray${flip ? ' is-flipped' : ''}`} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <path d="M1 11C28 9 50 22 61 50S76 80 78 93" fill="none" stroke="var(--antique)" strokeWidth=".9" strokeLinecap="round" />
      <Leaf x={14} y={10.4} len={15} rot={-34} fill="var(--green-deep)" />
      <Leaf x={25} y={12.6} len={17} rot={28} fill="var(--green)" />
      <Leaf x={40} y={19} len={16} rot={-52} fill="var(--green-deep)" />
      <Leaf x={52} y={33} len={15} rot={52} fill="var(--green)" />
      <Leaf x={61} y={50} len={16} rot={-18} fill="var(--green-deep)" />
      <Leaf x={66} y={66} len={14} rot={40} fill="var(--green)" />
      <Blossom x={40} y={31} r={9.5} petal="var(--berry)" hi="var(--berry-hi)" />
      <Blossom x={62} y={59} r={6.5} petal="var(--blush)" hi="#fff3ee" centre="var(--antique)" />
      <Blossom x={18} y={22} r={5} petal="var(--blush)" hi="#fff3ee" centre="var(--antique)" />
      <circle cx="51" cy="14" r="1.5" fill="var(--champagne)" />
      <circle cx="73" cy="80" r="1.4" fill="var(--champagne)" />
    </svg>
  )
}

// The ribbon the heading "A Personal Addendum" sits on: notched tails behind a berry banner
export function Ribbon({ children }) {
  return (
    <div className="closing__ribbon">
      <svg viewBox="0 0 280 34" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="rb-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a13a5c" />
            <stop offset=".55" stopColor="var(--berry)" />
            <stop offset="1" stopColor="#6e2340" />
          </linearGradient>
        </defs>
        <path d="M0 8h30v22H0l9-11Z" fill="var(--berry-deep)" />
        <path d="M280 8h-30v22h30l-9-11Z" fill="var(--berry-deep)" />
        <path d="M22 2h236v26H22Z" fill="url(#rb-face)" />
        <path d="M25 5h230v20H25Z" fill="none" stroke="var(--champagne)" strokeWidth=".7" opacity=".7" />
      </svg>
      <span className="closing__label">{children}</span>
    </div>
  )
}

// The ring of January's days around her star, the 15th marked (the same ring as on Screen 2)
export function DayRing() {
  const ticks = []
  for (let d = 0; d < 31; d++) {
    const a = ((d / 31) * 360 - 90) * (Math.PI / 180)
    const big = d === 14
    const r1 = big ? 15.4 : 16.6
    const r2 = 18.1
    ticks.push(
      <line
        key={d}
        x1={+(HER[0] + r1 * Math.cos(a)).toFixed(2)}
        y1={+(HER[1] + r1 * Math.sin(a)).toFixed(2)}
        x2={+(HER[0] + r2 * Math.cos(a)).toFixed(2)}
        y2={+(HER[1] + r2 * Math.sin(a)).toFixed(2)}
        strokeWidth={big ? 0.55 : 0.28}
        opacity={big ? 0.95 : 0.5}
      />,
    )
  }
  return (
    <svg className="closing__ring" viewBox="0 0 76 56" aria-hidden="true" focusable="false">
      <g stroke="#e3cb92" strokeLinecap="round">{ticks}</g>
    </svg>
  )
}

export function Crescent() {
  return (
    <svg className="closing__moon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M21 4.5A12 12 0 1 0 27.5 22 10 10 0 0 1 21 4.5Z" fill="none" stroke="var(--champagne)" strokeWidth="1" strokeLinejoin="round" />
      <path d="M21 4.5A12 12 0 1 0 27.5 22 10 10 0 0 1 21 4.5Z" fill="#f2dfaa" opacity=".08" />
    </svg>
  )
}

// A hand-drawn swash under the signature, ending in a small four-pointed star
export function Swash() {
  return (
    <svg className="closing__swash" viewBox="0 0 200 24" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sw-g" x1="0" x2="1">
          <stop offset="0" stopColor="#d8bd83" stopOpacity="0" />
          <stop offset=".25" stopColor="#d8bd83" />
          <stop offset="1" stopColor="#f2dfaa" />
        </linearGradient>
      </defs>
      <path d="M6 15C34 4 58 21 92 12S150 4 176 12" fill="none" stroke="url(#sw-g)" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M22 18C58 12 100 17 150 15" fill="none" stroke="url(#sw-g)" strokeWidth=".55" strokeLinecap="round" opacity=".7" />
      <path d="M186 4l1.9 6.1 6.1 1.9-6.1 1.9-1.9 6.1-1.9-6.1-6.1-1.9 6.1-1.9Z" fill="#f2dfaa" />
    </svg>
  )
}
