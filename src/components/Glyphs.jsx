// Small engraved emblems, drawn in line style in a 32 x 32 box (the crown and the columns
// differ a little). They take their colour from CSS (currentColor) and are hidden from
// screen readers: each one only decorates a label that already says the same thing in words.
import { CrownArt } from './Ornaments'

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export const GlyphCrown = (p) => (
  <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" focusable="false" {...p}>
    <CrownArt stroke="currentColor" />
  </svg>
)

export const GlyphGossip = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.5" {...line} {...p}>
    <path d="M5 6.5h22a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1-2.5 2.5H15.5L9 28v-5.5H5A2.5 2.5 0 0 1 2.5 20V9A2.5 2.5 0 0 1 5 6.5Z" />
    <path d="M8.5 12.5h15M8.5 17h9" strokeWidth="1.2" />
    <path d="M26.5 2.5l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9Z" fill="currentColor" stroke="none" />
  </svg>
)

export const GlyphMusic = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.5" {...line} {...p}>
    <path d="M11 24V8.5l14-3V21" />
    <path d="M11 12.5l14-3" strokeWidth="2.4" />
    <ellipse cx="8" cy="24.5" rx="3.6" ry="2.8" fill="currentColor" stroke="none" transform="rotate(-18 8 24.5)" />
    <ellipse cx="22" cy="21.5" rx="3.6" ry="2.8" fill="currentColor" stroke="none" transform="rotate(-18 22 21.5)" />
  </svg>
)

export const GlyphFun = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <path d="M15 3l2.6 8.2L26 14l-8.4 2.8L15 25l-2.6-8.2L4 14l8.4-2.8Z" />
    <path d="M25.5 20l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1Z" fill="currentColor" stroke="none" />
    <circle cx="5.5" cy="26" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="26" cy="5.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)

export const GlyphCompass = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <circle cx="16" cy="16" r="12.5" />
    <circle cx="16" cy="16" r="10" strokeWidth=".6" opacity=".7" />
    <path d="M16 5.5l3.2 8.3L16 16l-3.2-2.2Z" fill="currentColor" />
    <path d="M16 26.5l-3.2-8.3L16 16l3.2 2.2Z" />
    <path d="M5.5 16l8.3-3.2L16 16l-2.2 3.2ZM26.5 16l-8.3 3.2L16 16l2.2-3.2Z" strokeWidth="1" />
  </svg>
)

export const GlyphScroll = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <path d="M9 5.5h15a2.5 2.5 0 0 1 2.5 2.5v14.5" />
    <path d="M9 5.5A2.5 2.5 0 0 0 6.5 8v16.5A2.5 2.5 0 0 0 9 27h14.5A3 3 0 0 0 26.5 24v-1.5H12v-14" />
    <path d="M12.5 11.5h10M12.5 15.5h10" strokeWidth="1.1" />
    <circle cx="21.5" cy="23" r="3.6" fill="currentColor" stroke="none" opacity=".9" />
  </svg>
)

export const GlyphGlass = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.6" {...line} {...p}>
    <circle cx="13.5" cy="13.5" r="8.5" />
    <circle cx="13.5" cy="13.5" r="5.8" strokeWidth=".7" opacity=".7" />
    <path d="M20 20l8 8" strokeWidth="2.6" />
  </svg>
)

export const GlyphMoon = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.5" {...line} {...p}>
    <path d="M21.5 5.5A11.5 11.5 0 1 0 26.5 22 9.5 9.5 0 0 1 21.5 5.5Z" />
    <path d="M25.5 5.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z" fill="currentColor" stroke="none" />
  </svg>
)

export const GlyphColumns = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <path d="M3.5 12L16 4.5 28.5 12Z" />
    <path d="M4.5 27.5h23M6 24.5h20" />
    <path d="M8 13v11M13 13v11M19 13v11M24 13v11" strokeWidth="1.6" />
  </svg>
)

export const GlyphGlobe = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <circle cx="16" cy="16" r="12" />
    <ellipse cx="16" cy="16" rx="5.2" ry="12" />
    <path d="M4.5 12h23M4.5 20h23" strokeWidth="1" />
    <path d="M16 4v24" strokeWidth=".9" />
  </svg>
)

export const GlyphQuill = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <path d="M26 5C16 6 9 12 8 22l-2 5 5-2c10-1 16-8 15-20Z" />
    <path d="M8 22C12 16 17 12 22 9" strokeWidth="1" />
  </svg>
)

// The class register: an open book ruled in lines, with a tick against a name
export const GlyphRegister = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <path d="M16 8.5C13 6.5 8 6 4.5 7v17c3.5-1 8.5-.5 11.5 1.5 3-2 8-2.5 11.5-1.5V7C24 6 19 6.5 16 8.5Z" />
    <path d="M16 8.5v17" strokeWidth="1" />
    <path d="M8 12h4.5M8 15.5h4.5M8 19h4.5" strokeWidth="1" />
    <path d="M19.2 14.5l2.2 2.4 4-4.8" strokeWidth="1.9" />
  </svg>
)

// PROPOSED: roll call. A sheet with a column of numbered boxes, the first few ticked
export const GlyphRoll = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <rect x="6" y="4" width="20" height="24" rx="2.2" />
    <path d="M10.5 10.2l1.4 1.5 2.6-3M10.5 16.2l1.4 1.5 2.6-3" strokeWidth="1.5" />
    <path d="M17.5 10h4.5M17.5 16h4.5" strokeWidth="1.1" />
    <rect x="10.2" y="21" width="4" height="3" rx=".6" strokeWidth="1.1" />
    <path d="M17.5 22.5h4.5" strokeWidth="1.1" />
  </svg>
)

// PROPOSED: answer key. A sheet with a circled tick and a pencil laid across it
export const GlyphKey = (p) => (
  <svg viewBox="0 0 32 32" strokeWidth="1.4" {...line} {...p}>
    <path d="M7 4.5h13l4.5 4.5v18.5H7Z" />
    <path d="M20 4.5V9h4.5" strokeWidth="1.1" />
    <circle cx="14.6" cy="15.2" r="4.6" />
    <path d="M12.4 15.4l1.6 1.7 3-3.6" strokeWidth="1.6" />
    <path d="M10.5 24h6" strokeWidth="1.1" />
    <path d="M17 26.5l8.6-8.6 2.2 2.2-8.6 8.6-3.2.9Z" fill="var(--bg)" />
    <path d="M24 19.5l2.2 2.2" strokeWidth="1.1" />
  </svg>
)
