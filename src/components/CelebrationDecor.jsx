import { useId } from 'react'
import carnationA from '../assets/carnation-a.webp'
import carnationB from '../assets/carnation-b.webp'
import featherA from '../assets/feather-a.webp'
import featherB from '../assets/feather-b.webp'
import gypsophila from '../assets/gypsophila.webp'
import petal from '../assets/petal-1.webp'
import { Leaf } from './Ornaments'

// Decoration for Screen 5, all of it hidden from screen readers and from taps:
//   Hangers     ornaments on fine threads, down the two sides of the page (never across the title)
//   SideVines   a leafy vine hanging from each end of the bunting, in the outer margin
//   Rays        faint rays of light fanning out behind the cake
//   StageFlora  feathers, carnations and baby's breath at the foot of the cake, to its sides
//   Chocolates  two small chocolate-filled cones lying on the table in front (a personal memory)
//   Dust        a few specks of gold in the air
// Anything that moves (the slow sway, the twinkle) is only switched on when the reader has not
// asked for reduced motion: see the end of BirthdayCelebration.css.

const star8 = (c) => (
  <>
    <path d="M0 -13l3 8.2 8.5-3.2-3.2 8.5 8.2 3-8.2 3 3.2 8.5-8.5-3.2-3 8.2-3-8.2-8.5 3.2 3.2-8.5-8.2-3 8.2-3-3.2-8.5 8.5 3.2Z" fill={c} opacity=".95" />
    <circle r="3" fill="var(--bg)" />
  </>
)
const drop = (c) => (
  <>
    <path d="M0 -14l8 14-8 14-8-14Z" fill="none" stroke={c} strokeWidth="1.3" />
    <path d="M0 -8l4.3 8-4.3 8-4.3-8Z" fill="var(--teal-hi)" opacity=".95" />
  </>
)
const spark = (c) => <path d="M0 -6l1.6 4.4L6 0l-4.4 1.6L0 6l-1.6-4.4L-6 0l4.4-1.6Z" fill={c} />
const sprig = () => (
  <g>
    <Leaf x={0} y={-10} len={12} rot={-100} fill="var(--green)" />
    <Leaf x={0} y={-3} len={12} rot={-70} fill="var(--green-deep)" />
    <Leaf x={0} y={-6} len={10} rot={-130} fill="var(--green-deep)" />
    <circle r="2.4" cy="2" fill="var(--blush)" />
  </g>
)

// x in percent of the width, thread length in px
const HANGING = [
  { x: 16, len: 262, draw: spark },
  { x: 84, len: 292, draw: sprig },
]
const W = 390

export function Hangers({ className = '' }) {
  return (
    <svg className={className} viewBox={`0 0 ${W} 190`} preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      {HANGING.map((h, i) => {
        const x = (h.x / 100) * W
        return (
          <g key={i} className="hang__sway" style={{ '--i': i }}>
            <path d={`M${x} 0V${h.len}`} stroke="var(--gold)" strokeOpacity=".5" strokeWidth=".8" />
            <g transform={`translate(${x} ${h.len + 14})`}>{h.draw('#d8bd83')}</g>
          </g>
        )
      })}
    </svg>
  )
}

// One vine for the left margin (the right one is this drawing mirrored). A slightly wandering
// stem with pairs of leaves that open out as it hangs, a few blush buds and champagne berries,
// and a small curl at the tip. It is drawn in a 34 x 276 box that hangs from the end of the bunting.
const VINE_N = 11
const vineX = (t) => 17 + 4.5 * Math.sin(t * 8.4)
function Vine({ ornament }) {
  const stem = []
  for (let k = 0; k <= 40; k++) stem.push(`${k ? 'L' : 'M'}${vineX(k / 40).toFixed(2)} ${(2 + (k / 40) * 226).toFixed(1)}`)
  const leaves = []
  const dots = []
  for (let i = 0; i < VINE_N; i++) {
    const t = (i + 0.6) / (VINE_N + 0.4)
    const x = vineX(t)
    const y = 2 + t * 226
    const len = 13 + 6 * Math.sin(Math.PI * Math.min(1, t * 1.25))
    leaves.push(<Leaf key={`a${i}`} x={x} y={y} len={len} rot={i % 2 ? 66 : 54} fill={i % 2 ? 'var(--green-deep)' : 'var(--green)'} />)
    leaves.push(<Leaf key={`b${i}`} x={x} y={y + 3} len={len * 0.92} rot={i % 2 ? 114 : 126} fill={i % 2 ? 'var(--green)' : 'var(--green-deep)'} />)
    if (i % 4 === 1) dots.push(<circle key={`d${i}`} cx={x + 2} cy={y + 9} r="2.6" fill="var(--blush)" />)
    if (i % 4 === 3) dots.push(<circle key={`d${i}`} cx={x - 1} cy={y + 8} r="1.9" fill="var(--champagne)" />)
  }
  return (
    <>
      <path d={stem.join('')} fill="none" stroke="var(--antique)" strokeWidth=".9" strokeLinecap="round" />
      {/* the tip of the vine carries one small ornament on a thread (it replaces the hanging
          ornaments that used to share this margin) */}
      <path d={`M${vineX(1).toFixed(1)} 228V246`} fill="none" stroke="var(--gold)" strokeOpacity=".6" strokeWidth=".8" />
      <g transform={`translate(${vineX(1).toFixed(1)} 258)`}>{ornament}</g>
      {leaves}
      {dots}
    </>
  )
}

export function SideVines() {
  return (
    <>
      <svg className="celebration__vine celebration__vine--l" viewBox="0 0 34 276" aria-hidden="true" focusable="false">
        <g className="vine__sway">
          <Vine ornament={<g transform="scale(.72)">{drop('#d8bd83')}</g>} />
        </g>
      </svg>
      <svg className="celebration__vine celebration__vine--r" viewBox="0 0 34 276" aria-hidden="true" focusable="false">
        <g className="vine__sway">
          <Vine ornament={<g transform="scale(.56)">{star8('#d8bd83')}</g>} />
        </g>
      </svg>
    </>
  )
}

// A small chocolate-filled cone, lying on its side: a narrow biscuit cone, filled to the brim with
// glossy milk chocolate (the wide end is the chocolate face). Drawn pointing right, wide end on the
// left; CSS mirrors it for the other one. About 4.6 : 1, like an index finger.
function ChocCone({ className }) {
  const id = useId()
  const weave = []
  for (let k = -4; k < 22; k++) {
    weave.push(<path key={`a${k}`} d={`M${20 + k * 5} 2L${60 + k * 5} 28`} />)
    weave.push(<path key={`b${k}`} d={`M${20 + k * 5} 28L${60 + k * 5} 2`} />)
  }
  return (
    <svg className={className} viewBox="0 0 124 30" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0ad6a" />
          <stop offset=".55" stopColor="#bd8445" />
          <stop offset="1" stopColor="#8a5527" />
        </linearGradient>
        <radialGradient id={`${id}-c`} cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#bb7e4c" />
          <stop offset=".5" stopColor="#8d5430" />
          <stop offset="1" stopColor="#613519" />
        </radialGradient>
        <clipPath id={`${id}-k`}>
          <path d="M20 2.2C40 4.6 88 10.6 119 13.4c2.6.3 2.6 3 0 3.2C88 19.4 40 25.4 20 27.8Z" />
        </clipPath>
      </defs>
      <ellipse cx="66" cy="28.4" rx="52" ry="1.8" fill="#0c0508" opacity=".45" />
      {/* the cone */}
      <path d="M20 2.2C40 4.6 88 10.6 119 13.4c2.6.3 2.6 3 0 3.2C88 19.4 40 25.4 20 27.8Z" fill={`url(#${id}-w)`} />
      <g clipPath={`url(#${id}-k)`} fill="none" stroke="#6b3d17" strokeWidth=".7" opacity=".5">
        {weave}
      </g>
      <path d="M22 4.6C46 7.6 90 12 118 14" fill="none" stroke="#fff3d0" strokeOpacity=".35" strokeWidth="1" strokeLinecap="round" />
      <path d="M22 26.4C46 23.6 90 18.6 118 15.8" fill="none" stroke="#4a2a0d" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" />
      {/* the rolled rim at the wide end, then the chocolate filling it flush to the brim */}
      <ellipse cx="20" cy="15" rx="7.2" ry="13.1" fill="#9a622d" />
      <ellipse cx="20" cy="15" rx="7.2" ry="13.1" fill="none" stroke="#e6b878" strokeOpacity=".55" strokeWidth=".7" />
      <ellipse cx="18.4" cy="15" rx="6.1" ry="12.3" fill={`url(#${id}-c)`} />
      <ellipse cx="18.4" cy="15" rx="6.1" ry="12.3" fill="none" stroke="#43220f" strokeOpacity=".5" strokeWidth=".6" />
      <path d="M14.6 6.2c2.8-1.6 5.8-.9 6.8 1M14.2 10.2c1.2-.9 2.6-1.1 3.7-.5" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="21" cy="21.6" rx="1.8" ry="3.2" fill="#c98f5c" opacity=".45" />
    </svg>
  )
}

const DUST = [[8, 22], [20, 40], [88, 18], [93, 46], [12, 62], [82, 70], [30, 12], [67, 30], [5, 80], [95, 78], [48, 8], [74, 54]]

export function StageFlora() {
  return (
    <>
      <div className="stage__rays" aria-hidden="true" />
      <div className="stage__dust" aria-hidden="true">
        {DUST.map(([x, y], i) => (
          <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: i % 3 ? 2 : 3, height: i % 3 ? 2 : 3, '--i': i }} />
        ))}
      </div>
      <div className="stage__flora" aria-hidden="true">
        <img className="flora flora__feather flora__feather--l" src={featherA} alt="" width="351" height="640" decoding="async" />
        <img className="flora flora__feather flora__feather--r" src={featherB} alt="" width="325" height="520" decoding="async" />
        <img className="flora flora__carn flora__carn--l" src={carnationA} alt="" width="480" height="471" decoding="async" />
        <img className="flora flora__carn flora__carn--r" src={carnationB} alt="" width="480" height="521" decoding="async" />
        <img className="flora flora__gyp flora__gyp--l" src={gypsophila} alt="" width="620" height="509" decoding="async" />
        <img className="flora flora__petal" src={petal} alt="" width="200" height="220" decoding="async" />
      </div>
      <div className="stage__choc" aria-hidden="true">
        <ChocCone className="choc choc--l" />
        <ChocCone className="choc choc--r" />
      </div>
    </>
  )
}

