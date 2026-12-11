// Moving between screens: one place for every duration, in milliseconds.
//
// A move is a short LEAVE (the screen fades and lifts away), then the next screen mounts and
// ENTERS (fades in and rises into place). Leave plus enter is about half a second from the tap
// to the new screen being fully settled. App.jsx uses these for its timers and writes them to
// the CSS as custom properties (see navTimingVars), so the animation and the timers cannot drift.
//
// Screen 1's own opening and its six-second reading pause are NOT here: they live in
// invitationTiming.js and are untouched. (Leaving Screen 1 skips the LEAVE step, because Screen 1
// has already said goodbye in its own way by clearing the velvet.)

export const NAV_LEAVE_MS = 130
export const NAV_ENTER_MS = 370
export const NAV_SETTLE_MS = NAV_LEAVE_MS + NAV_ENTER_MS // 500 from the tap

// A view transition takes about half a second. If the browser has not reported it finished by
// this time, it is stopped, so taps are never blocked for long.
export const NAV_VT_GUARD_MS = 1500

// How long the warm light behind the arriving screen takes to rise and fade.
export const NAV_BLOOM_MS = 520

// With reduced motion there is no movement: just a fade of this length.
export const NAV_REDUCED_FADE_MS = 200

export const navTimingVars = {
  '--nav-leave': `${NAV_LEAVE_MS}ms`,
  '--nav-enter': `${NAV_ENTER_MS}ms`,
  '--nav-bloom': `${NAV_BLOOM_MS}ms`,
  '--nav-reduced': `${NAV_REDUCED_FADE_MS}ms`,
}
