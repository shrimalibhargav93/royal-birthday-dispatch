import { useId } from 'react'
import './WaxSeal.css'

// ---------- The wax edge ----------
// Real sealing wax is never a perfect circle: it pools, squeezes out in a few lobes
// and has a soft, lumpy edge. This builds that outline once when the file loads
// (not on every render): a circle whose radius wobbles, plus three bulges where the
// wax "squeezed out", then smoothed into one curve.
const EDGE_POINTS = 72

// A smooth bump of height `amp` around the angle `center`
const lobe = (angle, center, width, amp) => {
  const d = Math.atan2(Math.sin(angle - center), Math.cos(angle - center))
  return amp * Math.exp(-((d / width) ** 2))
}

const WAX_EDGE = (() => {
  const pts = []
  for (let i = 0; i < EDGE_POINTS; i++) {
    const a = (i / EDGE_POINTS) * Math.PI * 2
    const r =
      38.5 +
      1.8 * Math.sin(3 * a + 0.4) +
      1.3 * Math.sin(5 * a + 1.7) +
      0.8 * Math.sin(9 * a + 0.2) +
      lobe(a, 0.8, 0.38, 4.6) +
      lobe(a, 3.7, 0.33, 3.6) +
      lobe(a, 5.35, 0.3, 3.2)
    pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)])
  }
  // Closed Catmull-Rom spline, written as cubic Bezier segments
  const f = (n) => n.toFixed(2)
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % pts.length]
    const p3 = pts[(i + 2) % pts.length]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`
  }
  return `${d}Z`
})()

// ---------- How the seal breaks ----------
// A seal is stuck to the flap above and the envelope below. When the flap lifts, the wax
// cracks along one jagged line: the upper half goes up WITH the flap and the lower half
// stays on the paper. Nothing else comes away: two pieces, no debris. The break is made
// from one fixed line (in the seal's own 0 to 100 box), not from random polygons:
//
//   CRACK        the jagged break line, left to right
const CRACK = [
  [-6, 50], [9, 47.5], [16, 50.5], [24, 49], [31, 54.5], [36, 52], [44, 53.5], [49, 48],
  [55, 46.5], [62, 51], [68, 50], [72, 55.5], [80, 53], [88, 49.5], [106, 51],
]

const poly = (pts) => `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(',')})`
const line = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join('')

// The upper half reaches 0.8 below the crack, tucked under the lower half, so there is
// never a hairline of background between the two halves in the first frame.
const UPPER_CLIP = poly([[-10, -10], [110, -10], ...[...CRACK].reverse().map(([x, y]) => [x, y + 0.8])])
const LOWER_CLIP = poly([...CRACK, [110, 110], [-10, 110]])

const CRACK_D = line(CRACK)

// The raised crown, shared by the shadow, highlight and body layers below
const CROWN = (
  <>
    <path d="M36 59 L33 44 L42 51 L50 39 L58 51 L67 44 L64 59 Z" />
    <rect x="36" y="61.5" width="28" height="5.5" rx="1.2" />
    <circle cx="33" cy="41.5" r="2.5" />
    <circle cx="50" cy="36.5" r="2.5" />
    <circle cx="67" cy="41.5" r="2.5" />
  </>
)

// The seal artwork, lit from the top left: ragged wax puddle, a raised rim, a pressed
// (slightly sunken) centre and a crown embossed into it.
//
// clip + edge are only used for the broken pieces: `clip` cuts the picture to that
// piece's shape, `edge` is the line along its fresh break, drawn as a lighter, matte band
// (the inside of wax is paler than its glossy skin) with a thin shadow under it.
function SealArt({ id, clip, edge }) {
  return (
    <svg className="wax-seal__art" viewBox="0 0 100 100" focusable="false" style={clip ? { clipPath: clip } : undefined}>
      <path d={WAX_EDGE} fill={`url(#${id}-puddle)`} />
      <path d={WAX_EDGE} fill="none" stroke={`url(#${id}-lip)`} strokeWidth="1.5" />
      <circle cx="50" cy="50" r="31.5" fill={`url(#${id}-plateau)`} />
      <circle cx="50" cy="50" r="29.2" fill="none" stroke={`url(#${id}-ridge)`} strokeWidth="2.3" />
      <circle cx="50" cy="50" r="27.4" fill={`url(#${id}-field)`} />
      <g className="wax-seal__emboss-shadow" transform="translate(0.9 1.1)">{CROWN}</g>
      <g className="wax-seal__emboss-light" transform="translate(-0.7 -0.8)">{CROWN}</g>
      <g fill={`url(#${id}-crown)`}>{CROWN}</g>
      <ellipse cx="34" cy="27" rx="15" ry="6.5" transform="rotate(-38 34 27)" fill={`url(#${id}-spec)`} />
      {edge && (
        // (kept inside the wax's own outline, so the break never pokes out past the seal)
        <g clipPath={`url(#${id}-wax)`}>
          <path className="wax-seal__fracture-shade" d={edge} pathLength="100" />
          <path className="wax-seal__fracture" d={edge} pathLength="100" />
        </g>
      )}
    </svg>
  )
}

// Gradients, defined once per seal and shared by every copy of the artwork inside it.
// Colours come from CSS (WaxSeal.css) so they follow the theme tokens.
function SealDefs({ id }) {
  return (
    <svg className="wax-seal__defs" width="0" height="0" focusable="false">
      <defs>
        <clipPath id={`${id}-wax`}>
          <path d={WAX_EDGE} />
        </clipPath>
        <radialGradient id={`${id}-puddle`} cx="38%" cy="32%" r="78%">
          <stop offset="0" className="wax-stop wax-stop--hi" />
          <stop offset="0.55" className="wax-stop wax-stop--mid" />
          <stop offset="1" className="wax-stop wax-stop--lo" />
        </radialGradient>
        <linearGradient id={`${id}-lip`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="wax-stop wax-stop--light" stopOpacity="0.55" />
          <stop offset="0.45" className="wax-stop wax-stop--light" stopOpacity="0" />
          <stop offset="0.62" className="wax-stop wax-stop--deep" stopOpacity="0" />
          <stop offset="1" className="wax-stop wax-stop--deep" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id={`${id}-plateau`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="wax-stop wax-stop--hi" />
          <stop offset="1" className="wax-stop wax-stop--lo" />
        </linearGradient>
        <linearGradient id={`${id}-ridge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="wax-stop wax-stop--light" />
          <stop offset="0.5" className="wax-stop wax-stop--mid" />
          <stop offset="1" className="wax-stop wax-stop--deep" />
        </linearGradient>
        <linearGradient id={`${id}-field`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="wax-stop wax-stop--lo" />
          <stop offset="0.55" className="wax-stop wax-stop--mid" />
          <stop offset="1" className="wax-stop wax-stop--hi" />
        </linearGradient>
        <linearGradient id={`${id}-crown`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="wax-stop wax-stop--hi" />
          <stop offset="1" className="wax-stop wax-stop--mid" />
        </linearGradient>
        <radialGradient id={`${id}-spec`}>
          <stop offset="0" className="wax-stop wax-stop--light" stopOpacity="0.4" />
          <stop offset="1" className="wax-stop wax-stop--light" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

// Burgundy sealing wax with an embossed crown. Decorative: the real button that
// opens the invitation is elsewhere, so this is hidden from screen readers.
//
// breaking: false = one whole seal.
// breaking: true  = the LOWER half of the broken seal (it stays on the envelope). The
//                   upper half is WaxSealUpper below, which lives on the flap so it lifts
//                   with it.
// (The whole seal is swapped for the halves at that moment, so there are no hairline
// seams while it is just sitting there.)
export default function WaxSeal({ className = '', breaking = false }) {
  const id = useId().replace(/:/g, '')

  return (
    <span className={`wax-seal${breaking ? ' wax-seal--breaking' : ''} ${className}`.trim()} aria-hidden="true">
      <SealDefs id={id} />

      {breaking ? (
        <>
          <span className="wax-seal__lower">
            <SealArt id={id} clip={LOWER_CLIP} edge={CRACK_D} />
          </span>
        </>
      ) : (
        <SealArt id={id} />
      )}
    </span>
  )
}

// The upper half of the broken seal. It is placed on the flap's outer face (see
// RoyalInvitation.jsx), so it swings up and away with the flap, exactly as it would if
// the wax were stuck to it.
export function WaxSealUpper({ className = '' }) {
  const id = useId().replace(/:/g, '')

  return (
    <span className={`wax-seal wax-seal--upper ${className}`.trim()} aria-hidden="true">
      <SealDefs id={id} />
      <SealArt id={id} clip={UPPER_CLIP} edge={CRACK_D} />
    </span>
  )
}
