// Screen 1 -> Screen 2: one place for every duration the opening and the reading pause
// depend on. RoyalInvitation.jsx reads these for its timers, and also writes them to the
// CSS as custom properties (--flight-delay, --flight-dur, --velvet-clear-dur, --spot-delay),
// so the letter's animation and the timer that follows it cannot drift apart.
// (Other, purely visual parts of the opening keep their own numbers in RoyalInvitation.css.)

// The letter's trip out of the envelope: it starts this long after the tap, and takes this long.
export const FLIGHT_DELAY_MS = 330
export const FLIGHT_DURATION_MS = 1130

// The moment the letter has settled, counted from the tap.
export const SETTLE_MS = FLIGHT_DELAY_MS + FLIGHT_DURATION_MS // 1460

// How long the letter is left on the screen to be read, counted from the moment it settles.
// The count only runs while the page is visible.
export const READING_MS = 6000

// At the end of the pause the velvet clears (so the next screen arrives on its plain
// background), then the next screen appears.
export const VELVET_CLEAR_MS = 440

// Lamplight gathers on the letter as it comes forward.
export const SPOT_DELAY_MS = 760
export const SPOT_DURATION_MS = 700

// With reduced motion there is no trip: the letter is simply there. A beat of
// the page's own change is still allowed before the reading count begins.
export const REDUCED_SETTLE_MS = 120

export const timingVars = {
  '--flight-delay': `${FLIGHT_DELAY_MS}ms`,
  '--flight-dur': `${FLIGHT_DURATION_MS}ms`,
  '--velvet-clear-dur': `${VELVET_CLEAR_MS}ms`,
  '--spot-delay': `${SPOT_DELAY_MS}ms`,
  '--spot-dur': `${SPOT_DURATION_MS}ms`,
}
