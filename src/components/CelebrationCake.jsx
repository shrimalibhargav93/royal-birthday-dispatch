import { useId } from 'react'

// The cake and the bunting for Screen 5, drawn as SVG (no image download).
// Purely decorative, so both are hidden from screen readers; the page text and the button
// say everything that matters.
//
// The cake takes a "state" and BirthdayCelebration.css does the rest:
//   intro    first view: the cake assembles, the five candles light and flicker
//   out      the candles go out left to right and smoke rises (stays that way until replay)
//   relight  "Light them again": the candles light up again left to right
//   lit      after a replay: lit and flickering, no entrance animation
// Colours are the five brand colours plus a few shades of them.

const r = (n) => +n.toFixed(2)

// A four-pointed star with curved-in sides
const star = (cx, cy, R, k = 0.16) =>
  `M${r(cx)} ${r(cy - R)} Q${r(cx + R * k)} ${r(cy - R * k)} ${r(cx + R)} ${r(cy)} Q${r(cx + R * k)} ${r(cy + R * k)} ${r(cx)} ${r(cy + R)} Q${r(cx - R * k)} ${r(cy + R * k)} ${r(cx - R)} ${r(cy)} Q${r(cx - R * k)} ${r(cy - R * k)} ${r(cx)} ${r(cy - R)}Z`

/* ---------- Bunting ---------- */

const FLAG_COLOURS = ['#7a3d52', '#F5EBDD', '#A77B7E', '#D8BD83', '#157a80', '#F5EBDD', '#A77B7E', '#D8BD83', '#7a3d52']
const SWAG = { p0: [-6, 8], p1: [180, 46], p2: [366, 8] } // the string: one curve, drawn once

const flags = FLAG_COLOURS.map((fill, i) => {
  const t = 0.07 + (i * 0.86) / (FLAG_COLOURS.length - 1)
  const at = (k) => (1 - t) ** 2 * SWAG.p0[k] + 2 * (1 - t) * t * SWAG.p1[k] + t * t * SWAG.p2[k]
  const slope = (k) => 2 * (1 - t) * (SWAG.p1[k] - SWAG.p0[k]) + 2 * t * (SWAG.p2[k] - SWAG.p1[k])
  const dark = fill === '#7a3d52' || fill === '#157a80'
  return {
    fill,
    dark,
    x: r(at(0)),
    y: r(at(1)),
    angle: r((Math.atan2(slope(1), slope(0)) * 180) / Math.PI),
    mark: dark ? '#D8BD83' : '#542B39',
  }
})

export function Garland({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 360 56" aria-hidden="true" focusable="false">
      <path
        d={`M${SWAG.p0} Q${SWAG.p1} ${SWAG.p2}`}
        fill="none"
        stroke="#D8BD83"
        strokeWidth="1"
        opacity="0.8"
      />
      {flags.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.angle})`}>
          {/* the inner group is the part that swings, from the point where the flag hangs */}
          <g className="garland__flag" style={{ '--i': i, '--dir': i % 2 ? 1 : -1 }}>
            <path
              d="M-11 0 L11 0 L0 25Z"
              fill={f.fill}
              stroke={f.dark ? '#D8BD83' : 'none'}
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path d={star(0, 9, 3.6)} fill={f.mark} opacity="0.9" />
          </g>
        </g>
      ))}
    </svg>
  )
}

/* ---------- Cake ---------- */

const CX = 160
const BOTTOM = { l: 46, r: 274, rx: 114, ry: 11, base: 316, top: 220 }
const TOP = { l: 84, r: 236, rx: 76, ry: 8.5, base: 218, top: 146 }
const RIBBON_Y = 276

const arcY = (tier, x) => tier.ry * Math.sqrt(Math.max(0, 1 - ((x - CX) / tier.rx) ** 2))

// small dots along the front edge of a tier
const frontDots = (tier, y, n, rad, inset = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = Math.PI * (0.04 + (0.92 * i) / (n - 1))
    return [r(CX - (tier.rx - inset) * Math.cos(a)), r(y + (tier.ry - inset * 0.1) * Math.sin(a)), rad]
  })

const scallops = frontDots(BOTTOM, BOTTOM.base - 5, 21, 5.2)
const scallopShine = frontDots(BOTTOM, BOTTOM.base - 6.4, 21, 1.6)
const pearls = frontDots(TOP, TOP.base - 6, 15, 2.1)

// chocolate drip on the top tier
const DRIPS = [[100, 20], [118, 11], [136, 27], [156, 14], [176, 24], [196, 12], [214, 21]]
const dripPath = (() => {
  let d = `M${TOP.l} ${TOP.top} `
  DRIPS.forEach(([x, len]) => {
    d += `L${x - 6} ${r(TOP.top + 8 + arcY(TOP, x) * 0.2)} Q${x - 6} ${TOP.top + len + 4} ${x} ${TOP.top + len + 4} Q${x + 6} ${TOP.top + len + 4} ${x + 6} ${TOP.top + 8} `
  })
  return `${d}L${TOP.r} ${TOP.top} A${TOP.rx} ${TOP.ry} 0 0 1 ${TOP.l} ${TOP.top}Z`
})()

// the five candles: position, height and colours
const CANDLES = [-52, -26, 0, 26, 52].map((dx, i) => {
  const x = CX + dx
  const base = TOP.top + 3 + 2.5 * (1 - (dx / TOP.rx) ** 2)
  const height = 44 + (i === 2 ? 4 : i % 2 ? 0 : 2)
  const [body, stripe] = [
    ['#A77B7E', '#c9a0a3'],
    ['#F5EBDD', '#e0d0bb'],
    ['#D8BD83', '#f1dfae'],
    ['#F5EBDD', '#e0d0bb'],
    ['#A77B7E', '#c9a0a3'],
  ][i]
  return { x, top: r(base - height), height, body, stripe }
})

const SPARKS = [[22, 150, 6], [298, 128, 5], [40, 96, 4], [284, 82, 6], [14, 232, 4], [306, 214, 4.5], [70, 60, 3.5], [250, 52, 3.5]]

export default function CelebrationCake({ state = 'intro', className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ref = (name) => `url(#${id}-${name})`

  return (
    <svg className={`cake ${className}`.trim()} data-state={state} viewBox="0 0 320 352" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#f6e3b0" stopOpacity=".55" />
          <stop offset=".45" stopColor="#D8BD83" stopOpacity=".18" />
          <stop offset="1" stopColor="#D8BD83" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-flame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4d2" />
          <stop offset=".55" stopColor="#f2dc9c" />
          <stop offset="1" stopColor="#d8bd83" />
        </linearGradient>
        <linearGradient id={`${id}-smoke`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#F5EBDD" stopOpacity=".5" />
          <stop offset="1" stopColor="#F5EBDD" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-tier`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#dccab4" />
          <stop offset=".22" stopColor="#f5ebdd" />
          <stop offset=".62" stopColor="#f8efe2" />
          <stop offset="1" stopColor="#dac8b2" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dfae" />
          <stop offset=".5" stopColor="#d8bd83" />
          <stop offset="1" stopColor="#a98a4e" />
        </linearGradient>
        <linearGradient id={`${id}-ganache`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b3548" />
          <stop offset="1" stopColor="#4a2432" />
        </linearGradient>
        <radialGradient id={`${id}-floor`}>
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <path id={`${id}-ribbon`} d={`M${BOTTOM.l} ${RIBBON_Y + 2} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 0 ${BOTTOM.r} ${RIBBON_Y + 2}`} />
      </defs>

      <g className="cake__sparks">
        {SPARKS.map(([x, y, s], i) => (
          <path key={i} d={star(x, y, s)} fill="#D8BD83" />
        ))}
      </g>

      {/* stand */}
      <g className="cake__part" style={{ '--d': '120ms' }}>
        <ellipse cx="160" cy="342" rx="86" ry="9" fill={ref('floor')} />
        <path d="M146 334 L174 334 L182 346 L138 346Z" fill={ref('gold')} />
        <ellipse cx="160" cy="346" rx="44" ry="4.2" fill="#a98a4e" />
        <ellipse cx="160" cy="328" rx="140" ry="13" fill="#8d7140" />
        <ellipse cx="160" cy="324" rx="140" ry="13" fill={ref('gold')} />
        <ellipse cx="160" cy="322" rx="130" ry="10.5" fill="none" stroke="#fbf0cf" strokeWidth=".8" opacity=".6" />
      </g>

      {/* bottom tier, with its ribbon */}
      <g className="cake__part" style={{ '--d': '320ms' }}>
        <path d={`M${BOTTOM.l} ${BOTTOM.top} V${BOTTOM.base} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 0 ${BOTTOM.r} ${BOTTOM.base} V${BOTTOM.top}Z`} fill={ref('tier')} />
        <ellipse cx="160" cy={BOTTOM.top} rx={BOTTOM.rx} ry={BOTTOM.ry} fill="#f9f1e5" />
        <path d={`M${BOTTOM.l} ${BOTTOM.top} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 0 ${BOTTOM.r} ${BOTTOM.top}`} fill="none" stroke="#D8BD83" strokeWidth="1.4" />
        <path
          d={`M${BOTTOM.l} ${RIBBON_Y - 15} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 0 ${BOTTOM.r} ${RIBBON_Y - 15} V${RIBBON_Y + 13} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 1 ${BOTTOM.l} ${RIBBON_Y + 13}Z`}
          fill="#542B39"
        />
        <path
          d={`M${BOTTOM.l} ${RIBBON_Y - 15} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 0 ${BOTTOM.r} ${RIBBON_Y - 15}M${BOTTOM.l} ${RIBBON_Y + 13} A${BOTTOM.rx} ${BOTTOM.ry} 0 0 0 ${BOTTOM.r} ${RIBBON_Y + 13}`}
          fill="none"
          stroke="#D8BD83"
          strokeWidth="1"
        />
        <text
          style={{ fontFamily: 'var(--font-display)' }}
          fontStyle="italic"
          fontWeight="600"
          fontSize="19"
          fill="#D8BD83"
          letterSpacing="1.2"
          textAnchor="middle"
        >
          <textPath href={`#${id}-ribbon`} startOffset="50%">
            Milady
          </textPath>
        </text>
        <path d={star(76, RIBBON_Y + 1 + arcY(BOTTOM, 76), 4)} fill="#D8BD83" />
        <path d={star(244, RIBBON_Y + 1 + arcY(BOTTOM, 244), 4)} fill="#D8BD83" />
        {scallops.map(([x, y, rad], i) => (
          <circle key={i} cx={x} cy={y} r={rad} fill="#A77B7E" />
        ))}
        {scallopShine.map(([x, y, rad], i) => (
          <circle key={i} cx={x} cy={y} r={rad} fill="#e7c7c9" />
        ))}
      </g>

      {/* top tier, with its drip */}
      <g className="cake__part" style={{ '--d': '520ms' }}>
        <path d={`M${TOP.l} ${TOP.top} V${TOP.base - 2} A${TOP.rx} ${TOP.ry} 0 0 0 ${TOP.r} ${TOP.base - 2} V${TOP.top}Z`} fill={ref('tier')} />
        <ellipse cx="160" cy={TOP.top} rx={TOP.rx} ry={TOP.ry} fill={ref('ganache')} />
        <path d={dripPath} fill={ref('ganache')} />
        <ellipse cx="160" cy={TOP.top} rx={TOP.rx} ry={TOP.ry} fill="none" stroke="#D8BD83" strokeWidth="1.2" />
        {pearls.map(([x, y, rad], i) => (
          <circle key={i} cx={x} cy={y} r={rad} fill="#D8BD83" />
        ))}
        <path d={star(124, 188, 3.4)} fill="#D8BD83" />
        <path d={star(196, 192, 3)} fill="#D8BD83" />
        <path d={star(160, 197, 3.8)} fill="#D8BD83" />
      </g>

      {/* the five candles, left to right (--i is the order used by every animation) */}
      {CANDLES.map((c, i) => (
        <g key={i} className="candle" style={{ '--i': i }}>
          <g className="candle__body">
            <rect x={c.x - 3.6} y={c.top} width="7.2" height={c.height} rx="1.6" fill={c.body} />
            <rect x={c.x - 3.6} y={c.top} width="2.6" height={c.height} rx="1.3" fill="#fff" opacity=".22" />
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M${c.x - 3.6} ${c.top + 8 + k * 9} l7.2 -4`} stroke={c.stripe} strokeWidth="1.4" opacity=".75" fill="none" />
            ))}
            <rect x={c.x - 3.6} y={c.top - 1.2} width="7.2" height="2.6" rx="1.3" fill="#2a1520" opacity=".35" />
            <path d={`M${c.x} ${c.top - 1} v-4`} stroke="#2a1520" strokeWidth="1" strokeLinecap="round" />
          </g>

          {/* light: glow, flame and bright core. Put out and relit as one piece. */}
          <g className="candle__light">
            <circle cx={c.x} cy={c.top - 14} r="27" fill={ref('glow')} />
            <g className="candle__flame">
              <path
                d={`M${c.x} ${c.top - 25} C${c.x + 5.5} ${c.top - 17}, ${c.x + 5} ${c.top - 8}, ${c.x} ${c.top - 6} C${c.x - 5} ${c.top - 8}, ${c.x - 5.5} ${c.top - 17}, ${c.x} ${c.top - 25}Z`}
                fill={ref('flame')}
              />
              <ellipse cx={c.x} cy={c.top - 11} rx="1.9" ry="3.6" fill="#fffdf6" opacity=".95" />
            </g>
          </g>

          <path
            className="candle__smoke"
            d={`M${c.x} ${c.top - 6} c-6 -10, 7 -16, 0 -27 c-5 -9, 5 -15, 1 -24`}
            pathLength="1"
            fill="none"
            stroke={ref('smoke')}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  )
}
