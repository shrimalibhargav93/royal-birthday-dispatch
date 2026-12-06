// Thin gold divider with a small diamond in the middle. Drawn as SVG, so no image download.
// Colour comes from CSS (currentColor), so any screen can recolour it.
export default function Ornament({ className = '' }) {
  return (
    <svg
      className={`ornament ${className}`.trim()}
      viewBox="0 0 120 12"
      width="120"
      height="12"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="6" x2="48" y2="6" stroke="currentColor" strokeWidth="1" />
      <line x1="72" y1="6" x2="120" y2="6" stroke="currentColor" strokeWidth="1" />
      <path d="M60 1 L65 6 L60 11 L55 6 Z" fill="currentColor" />
    </svg>
  )
}
