// True when the visitor's device asks for reduced motion.
// Checked at the moment of an interaction, so it always reflects the current setting.
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
