// One corner of the sheet's border: a small curl and diamond. Drawn once; the other three
// corners are this same drawing flipped in CSS (see Announcement.css).
// (Same drawing as the corners on Screen 1's letter, kept separate so Screen 1 is untouched.)
export default function CornerOrnament({ position }) {
  return (
    <svg
      className={`announcement__corner announcement__corner--${position}`}
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 19C3 10 10 3 19 3" strokeWidth=".9" />
      <path d="M5.5 11C6.5 8 8 6.5 11 5.5" strokeWidth=".6" />
      <path d="M7.2 4.2l2.6 2.6-2.6 2.6-2.6-2.6Z" fill="currentColor" stroke="none" />
      <circle cx="3" cy="19.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="3" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
