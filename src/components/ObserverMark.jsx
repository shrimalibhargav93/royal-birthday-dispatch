import { useId } from 'react'

// The Observer's Mark: two stars joined by a fine thread.
//   Her Ladyship's star  larger, brighter, with a soft glow
//   the observer's star  smaller, softer gold, no glow
// Purely decorative, so it is hidden from screen readers. It is never explained on the site.
// It is drawn in the same 76 x 56 box everywhere; the size is set from CSS (see Gazette.css),
// and the glow is allowed to spill outside that box.
//
// The geometry below is the approved design. Change it only on purpose.

// A four-pointed star with curved-in sides. k pulls the sides in (smaller k = thinner rays).
function starPath(cx, cy, R, k, rotate = 0) {
  const corners = [
    [0, -R],
    [R, 0],
    [0, R],
    [-R, 0],
  ]
  const pulls = [
    [k, -k],
    [k, k],
    [-k, k],
    [-k, -k],
  ]
  const angle = (rotate * Math.PI) / 180
  const at = ([x, y]) =>
    [cx + x * Math.cos(angle) - y * Math.sin(angle), cy + x * Math.sin(angle) + y * Math.cos(angle)]
      .map((v) => +v.toFixed(2))
      .join(' ')
  let d = `M${at(corners[0])}`
  for (let i = 0; i < 4; i++) {
    d += ` Q${at(pulls[i])} ${at(corners[(i + 1) % 4])}`
  }
  return `${d}Z`
}

const HER = [58, 18] // centre of Her Ladyship's star
const OBSERVER = [10, 41.5] // centre of the observer's star

const herRays = starPath(HER[0], HER[1], 13.5, 2.5)
const herDiagonalRays = starPath(HER[0], HER[1], 9.6, 0.9, 45)
const observerStar = starPath(OBSERVER[0], OBSERVER[1], 5.8, 1.2)
const thread = `M15.5 43.5 C29 53.5, 50 49.5, ${HER[0] - 0.4} ${HER[1] + 14.6}`

export default function ObserverMark({ className = '' }) {
  // useId gives each copy its own gradient names, so several marks can share a page
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <svg
      className={`observer-mark ${className}`.trim()}
      viewBox="0 0 76 56"
      width="76"
      height="56"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f3dfae" stopOpacity="0.62" />
          <stop offset="0.38" stopColor="#d8bd83" stopOpacity="0.26" />
          <stop offset="1" stopColor="#d8bd83" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-her`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff4d2" />
          <stop offset="0.55" stopColor="#f0d99f" />
          <stop offset="1" stopColor="#d8bd83" />
        </radialGradient>
        <linearGradient
          id={`${id}-thread`}
          gradientUnits="userSpaceOnUse"
          x1="15"
          y1="44"
          x2={HER[0]}
          y2={HER[1] + 12}
        >
          <stop offset="0" stopColor="#d8bd83" stopOpacity="0.5" />
          <stop offset="1" stopColor="#e8d19a" stopOpacity="0.95" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>

      {/* the thread between them */}
      <path
        className="observer-mark__thread"
        d={thread}
        fill="none"
        stroke={`url(#${id}-thread)`}
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Her Ladyship's star: larger, brighter, glowing */}
      <g className="observer-mark__her">
        <circle cx={HER[0]} cy={HER[1]} r="25" fill={`url(#${id}-halo)`} />
        <path d={herRays} fill="#f2dc9c" filter={`url(#${id}-glow)`} opacity="0.85" />
        <path d={herDiagonalRays} fill="#ecd496" opacity="0.95" />
        <path d={herRays} fill={`url(#${id}-her)`} />
        <circle cx={HER[0]} cy={HER[1]} r="1.5" fill="#fffaf0" />
      </g>

      {/* the observer's star: smaller, softer, no glow */}
      <path className="observer-mark__observer" d={observerStar} fill="#bda470" opacity="0.9" />
    </svg>
  )
}
