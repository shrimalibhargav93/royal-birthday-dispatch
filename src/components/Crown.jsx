// Small line-drawn crown, used as the crest on the invitation's letterhead.
// Drawn as SVG (no image download). Colour comes from CSS (currentColor).
export default function Crown({ className = '' }) {
  return (
    <svg
      className={`crown ${className}`.trim()}
      viewBox="0 0 64 44"
      width="34"
      height="23"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M10 33 L5 14 L20 24 L32 7 L44 24 L59 14 L54 33 Z" />
        <rect x="10" y="36" width="44" height="6" rx="1.5" />
      </g>
      <g fill="currentColor">
        <circle cx="5" cy="11" r="2.8" />
        <circle cx="32" cy="4" r="2.8" />
        <circle cx="59" cy="11" r="2.8" />
      </g>
    </svg>
  )
}
