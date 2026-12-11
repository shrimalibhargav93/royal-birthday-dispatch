import { useId } from 'react'

// Shared decorative drawings for Screens 2 to 5: the peacock-feather crest, silk bows,
// ruffled blossoms, leaves, vines and the date medallion. Everything is inline SVG (no
// image files), coloured from the theme tokens (see styles/theme.css), and hidden from
// screen readers, so none of it is ever read out.

const f = (n) => +n.toFixed(2)

// A scalloped circle (the edge of a seal, rosette or ruffled flower): n bumps
export function rosettePath(cx, cy, r, n, depth) {
  const steps = n * 12
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2
    const rr = r + depth * Math.cos(a * n) * 0.5
    d += `${i ? 'L' : 'M'}${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`
  }
  return `${d}Z`
}

// The barbs of a feather: computed once, they never change
const BARBS = (() => {
  let d = ''
  const N = 34
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1)
    const y = 112 - t * 74
    const L = 5 + 11 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)), 0.8)
    const a = ((58 - 26 * t) * Math.PI) / 180
    const dx = L * Math.cos(a)
    const dy = L * Math.sin(a)
    d += `M20 ${f(y)}q${f(-dx * 0.55)} ${f(-dy * 0.1)} ${f(-dx)} ${f(-dy)}M20 ${f(y)}q${f(dx * 0.55)} ${f(-dy * 0.1)} ${f(dx)} ${f(-dy)}`
  }
  return d
})()

// A peacock feather standing upright (the eye at the top), in a 40 x 120 box, with the
// eye in jewel colours. `tone` picks the stem and barb colour for the background it sits on.
export function FeatherArt({ eye = 'var(--teal)', ring = 'var(--champagne)', core = 'var(--teal-deep)', barb = 'var(--antique)' }) {
  return (
    <>
      <path d="M20 119C19.4 96 20.6 62 20 32" fill="none" stroke={barb} strokeWidth="1.1" strokeLinecap="round" />
      <path d={BARBS} fill="none" stroke={barb} strokeWidth=".75" strokeLinecap="round" opacity=".9" />
      <path d="M20 9C29.5 11 33 24 28.5 34C25.5 40 14.5 40 11.5 34C7 24 10.5 11 20 9Z" fill={eye} stroke={ring} strokeWidth=".9" />
      <ellipse cx="20" cy="26" rx="7.4" ry="10.4" fill={core} stroke={ring} strokeWidth=".7" />
      <ellipse cx="20" cy="26.5" rx="4.4" ry="6.2" fill={ring} />
      <ellipse cx="20" cy="26.8" rx="2" ry="3" fill={core} />
      <path d="M20 9C18 5.5 15.5 3.5 13 2.5M20 9C20 5 20 3 20 .5M20 9C22 5.5 24.5 3.5 27 2.5" fill="none" stroke={barb} strokeWidth=".7" strokeLinecap="round" />
    </>
  )
}

// A feather placed by its base at (x, y), turned by `deg`, at scale `s`
export function FeatherAt({ x, y, deg, s, ...colours }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg}) scale(${s}) translate(-20 -119)`}>
      <FeatherArt {...colours} />
    </g>
  )
}

// A single, stand-alone feather as its own drawing
export function Feather({ className = '', ...colours }) {
  return (
    <svg className={className} viewBox="0 0 40 120" aria-hidden="true" focusable="false">
      <FeatherArt {...colours} />
    </svg>
  )
}

// The gold, as a gradient (light on top left, deeper on the bottom right, a flash near the end)
export function FoilGradient({ id }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f7e8bd" />
      <stop offset=".3" stopColor="#e2c78a" />
      <stop offset=".58" stopColor="#b98f55" />
      <stop offset=".82" stopColor="#eed59a" />
      <stop offset="1" stopColor="#b38a50" />
    </linearGradient>
  )
}

// The crown, drawn in a 64 x 44 box in one colour (`stroke`), filled with `paper` so
// whatever is behind it is hidden
export function CrownArt({ stroke, paper = 'none' }) {
  return (
    <>
      <g fill={paper} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M8 36 L5 14 L19 24 L32 6 L45 24 L59 14 L56 36 Z" />
        <path d="M8 36 H56" />
        <path d="M10 41 H54" strokeWidth="1.2" />
      </g>
      <g fill={stroke}>
        <circle cx="5" cy="12.5" r="2.2" />
        <circle cx="32" cy="4.5" r="2.4" />
        <circle cx="59" cy="12.5" r="2.2" />
        <path d="M32 29.5l2.5 2.5-2.5 2.5-2.5-2.5Z" />
      </g>
    </>
  )
}

// A silk bow centred on (0, 0), about 60 wide. Place it with a <g transform>.
export function BowArt({ fill = 'var(--berry)', hi = 'var(--berry-hi)', dark = 'var(--berry-deep)', tails = true }) {
  return (
    <>
      {tails && (
        <>
          <path d="M-3 4L-17 30L-9 27L-5 34L2 8Z" fill={dark} />
          <path d="M3 4L17 30L9 27L5 34L-2 8Z" fill={fill} />
          <path d="M-3 4L-17 30L-9 27" fill="none" stroke={hi} strokeWidth=".6" opacity=".7" />
        </>
      )}
      <path d="M0 0C-8-15-26-19-30-8C-33 3-14 9 0 0Z" fill={fill} stroke={dark} strokeWidth=".5" />
      <path d="M0 0C8-15 26-19 30-8C33 3 14 9 0 0Z" fill={fill} stroke={dark} strokeWidth=".5" />
      <path d="M-4-4C-12-10-21-11-25-7M4-4C12-10 21-11 25-7" fill="none" stroke={hi} strokeWidth=".9" opacity=".8" />
      <path d="M-4 3C-12 3-21 0-26-4M4 3C12 3 21 0 26-4" fill="none" stroke={dark} strokeWidth=".6" opacity=".5" />
      <ellipse cx="0" cy="0" rx="5.2" ry="6" fill={fill} stroke={dark} strokeWidth=".6" />
      <path d="M-3-2C-1-4 2-4 3-2" stroke={hi} strokeWidth=".8" fill="none" />
    </>
  )
}

// The crest: a crown over two crossed peacock feathers, tied with a silk bow.
// `paper` is the colour behind it (the crown is filled with it so the feathers pass behind).
export function Crest({ className = '', paper = 'var(--ivory)', barb = 'var(--antique)', ring = 'var(--champagne)' }) {
  const foil = useId()
  return (
    <svg className={className} viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <defs>
        <FoilGradient id={foil} />
      </defs>
      <FeatherAt x={60} y={86} deg={-38} s={0.7} barb={barb} ring={ring} />
      <FeatherAt x={60} y={86} deg={38} s={0.7} barb={barb} ring={ring} />
      <g transform="translate(26 3) scale(.94)">
        <CrownArt stroke={`url(#${foil})`} paper={paper} />
        <path d="M12 33h40" stroke="var(--teal)" strokeWidth="3.2" opacity=".9" />
      </g>
      <g transform="translate(60 80) scale(.5)">
        <BowArt />
      </g>
    </svg>
  )
}

// A leaf from (x, y), `len` long, turned by `rot`
export function Leaf({ x, y, len, rot, fill = 'var(--green)', vein = 'rgba(255,255,255,.28)' }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)})`}>
      <path d={`M0 0Q${f(len * 0.5)} ${f(-len * 0.34)} ${f(len)} 0Q${f(len * 0.5)} ${f(len * 0.34)} 0 0Z`} fill={fill} />
      <path d={`M${f(len * 0.1)} 0L${f(len * 0.88)} 0`} stroke={vein} strokeWidth=".5" fill="none" />
    </g>
  )
}

// A ruffled carnation seen from above, centred on (x, y)
export function Blossom({ x, y, r, petal = 'var(--berry)', hi = 'var(--berry-hi)', centre = 'var(--champagne)' }) {
  return (
    <g>
      <path d={rosettePath(x, y, r, 9, r * 0.26)} fill={petal} stroke="rgba(0,0,0,.18)" strokeWidth=".5" />
      <path d={rosettePath(x, y, r * 0.74, 8, r * 0.22)} fill={hi} opacity=".55" stroke="rgba(0,0,0,.15)" strokeWidth=".4" />
      <path d={rosettePath(x, y, r * 0.48, 6, r * 0.17)} fill={hi} opacity=".85" />
      <circle cx={x} cy={y} r={f(r * 0.17)} fill={centre} opacity=".9" />
    </g>
  )
}

// A short botanical divider: a gold stem with leaves and three blossoms in the middle.
// `blossoms={false}` gives a quieter one with just a diamond.
export function Vine({ className = '', w = 300, h = 36, blossoms = true, leafLight = 'var(--green)', leafDeep = 'var(--green-deep)', stem = 'var(--antique)', petal = 'var(--berry)', petalHi = 'var(--berry-hi)', small = 'var(--blush)' }) {
  const cy = h / 2
  let d = ''
  for (let x = 0; x <= w; x += 3) d += `${x ? 'L' : 'M'}${x} ${f(cy + 2.4 * Math.sin(x / 14))}`
  const n = 11
  const leaves = []
  for (let i = 0; i < n; i++) {
    const x = 14 + (i * (w - 28)) / (n - 1)
    if (Math.abs(x - w / 2) < 22) continue
    const dir = x < w / 2 ? -1 : 1
    const side = i % 2 ? 1 : -1
    const y = cy + 2.4 * Math.sin(x / 14)
    leaves.push(<Leaf key={i} x={x} y={y} len={12 - (Math.abs(x - w / 2) / w) * 6} rot={(dir === 1 ? 0 : 180) + side * 38} fill={i % 2 ? leafLight : leafDeep} />)
  }
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke={stem} strokeWidth=".9" />
      {leaves}
      {blossoms ? (
        <>
          <Blossom x={w / 2} y={cy} r={8.5} petal={petal} hi={petalHi} />
          <Blossom x={w / 2 - 36} y={cy - 1} r={5} petal={small} hi="#fff3ee" centre="var(--antique)" />
          <Blossom x={w / 2 + 36} y={cy - 1} r={5} petal={small} hi="#fff3ee" centre="var(--antique)" />
          <circle cx={w / 2 - 62} cy={cy} r="1.4" fill="var(--champagne)" />
          <circle cx={w / 2 + 62} cy={cy} r="1.4" fill="var(--champagne)" />
        </>
      ) : (
        <path d={`M${w / 2} ${cy - 6}l5 6-5 6-5-6Z`} fill={stem} />
      )}
    </svg>
  )
}

// The date medallion (Screen 2): a ring of the 31 days of January with the 15th marked,
// laurel round the lower half, and "15" and "JANUARY" on a deep berry disc.
export function DateMedallion({ className = '', day, month }) {
  const arcId = useId()
  const foil = useId()
  const disc = useId()
  // 31 day ticks round the ring, the 15th at the top as a diamond
  let ticks = ''
  let diamond = null
  for (let i = 1; i <= 31; i++) {
    const a = ((-90 + ((i - 15) * 360) / 31) * Math.PI) / 180
    if (i === 15) {
      const cx = 100 + 80 * Math.cos(a)
      const cy = 100 + 80 * Math.sin(a)
      diamond = `M${f(cx)} ${f(cy - 6.5)}l5.4 6.5-5.4 6.5-5.4-6.5Z`
    } else {
      const r2 = i % 5 === 0 ? 87 : 83
      ticks += `M${f(100 + 78 * Math.cos(a))} ${f(100 + 78 * Math.sin(a))}L${f(100 + r2 * Math.cos(a))} ${f(100 + r2 * Math.sin(a))}`
    }
  }
  // A laurel wreath round the lower two thirds of the ring: two stems that meet at the bottom
  // under a small knot, each carrying paired leaves that shrink as they climb, with a few
  // champagne berries between them.
  const LEAVES = 11
  const STEP = 9.4
  const sprigs = [1, -1].map((side) => {
    const leaves = []
    const berries = []
    for (let i = 0; i < LEAVES; i++) {
      const deg = side === 1 ? 97 + i * STEP : 83 - i * STEP
      const a = (deg * Math.PI) / 180
      const grow = deg + (side === 1 ? 90 : -90)
      const x = 100 + 101.5 * Math.cos(a)
      const y = 100 + 101.5 * Math.sin(a)
      const len = 17 - i * 0.7
      const w = 4.3 - i * 0.15
      for (const off of [36, -36]) {
        leaves.push(
          <path
            key={`${i}${off}`}
            d={`M0 0Q${f(len * 0.45)} ${f(-w)} ${f(len)} 0Q${f(len * 0.45)} ${f(w)} 0 0Z`}
            transform={`translate(${f(x)} ${f(y)}) rotate(${f(grow + off)})`}
            fill={(i + (off > 0 ? 1 : 0)) % 2 ? 'var(--green)' : 'var(--green-deep)'}
          />,
        )
      }
      if (i % 3 === 2) {
        const b = ((deg + STEP / 2) * Math.PI) / 180
        berries.push(<circle key={`b${i}`} cx={f(100 + 101.5 * Math.cos(b))} cy={f(100 + 101.5 * Math.sin(b))} r="1.7" fill="var(--champagne)" />)
      }
    }
    const a0 = ((side === 1 ? 94 : 86) * Math.PI) / 180
    const a1 = ((side === 1 ? 97 + (LEAVES - 1) * STEP + 4 : 83 - (LEAVES - 1) * STEP - 4) * Math.PI) / 180
    return (
      <g key={side}>
        <path d={`M${f(100 + 101.5 * Math.cos(a0))} ${f(100 + 101.5 * Math.sin(a0))}A101.5 101.5 0 0 ${side === 1 ? 1 : 0} ${f(100 + 101.5 * Math.cos(a1))} ${f(100 + 101.5 * Math.sin(a1))}`} fill="none" stroke="var(--antique)" strokeWidth=".9" />
        {leaves}
        {berries}
      </g>
    )
  })
  // the knot where the two stems meet
  const knot = (
    <g>
      <path d="M100 196.5l-7 9.5 7-3.2 7 3.2Z" fill="var(--berry-deep)" />
      <path d="M100 197.5c-5.6-3-5.5-8.4 0-8.4s5.6 5.4 0 8.4Z" fill="var(--berry)" stroke="var(--champagne)" strokeWidth=".5" />
    </g>
  )
  return (
    <svg className={className} viewBox="-14 -6 228 228" aria-hidden="true" focusable="false">
      <defs>
        <FoilGradient id={foil} />
        <radialGradient id={disc} cx=".5" cy=".38" r=".75">
          <stop offset="0" stopColor="var(--berry)" />
          <stop offset="1" stopColor="var(--berry-deep)" />
        </radialGradient>
        <path id={arcId} d="M32 100A68 68 0 0 0 168 100" />
      </defs>
      {sprigs}
      <circle cx="100" cy="100" r="96" fill="none" stroke={`url(#${foil})`} strokeWidth="1.5" />
      <circle cx="100" cy="100" r="92.5" fill="none" stroke="var(--antique)" strokeWidth=".5" opacity=".8" />
      {knot}
      <path d={ticks} stroke="var(--antique)" strokeWidth=".9" strokeLinecap="round" fill="none" />
      <path d={diamond} fill="var(--teal)" stroke={`url(#${foil})`} strokeWidth=".9" />
      <circle cx="100" cy="100" r="73" fill={`url(#${disc})`} stroke={`url(#${foil})`} strokeWidth="1.4" />
      <circle cx="100" cy="100" r="68.5" fill="none" stroke="var(--champagne)" strokeWidth=".5" opacity=".55" strokeDasharray="1 3.2" />
      <text x="100" y="135" textAnchor="middle" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 108, fontVariantNumeric: 'lining-nums' }} fill="var(--champagne)">
        {day}
      </text>
      <text style={{ fontFamily: 'var(--font-label)', fontWeight: 500, fontSize: 11.5, letterSpacing: '3.4px' }} fill="var(--champagne)">
        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
          {month.toUpperCase()}
        </textPath>
      </text>
      <path d="M100 44l1.3 2.6 2.6 1.3-2.6 1.3-1.3 2.6-1.3-2.6-2.6-1.3 2.6-1.3Z" fill="var(--champagne)" />
    </svg>
  )
}

// A guilloche band: two interlaced waves and a finer third, like the border of a banknote.
// It stretches to whatever width it is given (the strokes stay one pixel thin).
export function Guilloche({ className = '', color = 'var(--gold)', w = 340, h = 10, amp = 3.2, lam = 9, opacity = 0.4 }) {
  const wave = (ph, a, l) => {
    let d = ''
    for (let x = 0; x <= w; x += 2) d += `${x ? 'L' : 'M'}${x} ${f(h / 2 + a * Math.sin(x / l + ph))}`
    return d
  }
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false" style={{ opacity }}>
      <g fill="none" stroke={color} strokeWidth="1" vectorEffect="non-scaling-stroke">
        <path d={wave(0, amp, lam)} vectorEffect="non-scaling-stroke" />
        <path d={wave(Math.PI, amp, lam)} vectorEffect="non-scaling-stroke" />
        <path d={wave(Math.PI / 2, amp * 0.7, lam * 0.62)} strokeWidth=".6" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  )
}
