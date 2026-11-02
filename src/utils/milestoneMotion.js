const SPEED = 20
const EASING_SECONDS = 0.22

// Integrate velocity rather than rounding scrollLeft to whole pixels each frame.
// Identical copies allow the offset to wrap without a visible jump.
export function advanceMilestoneDrift(state, { elapsed, width, canDrift, canWrap, immediateStop }) {
  const seconds = Math.min(Math.max(elapsed, 0), 40) / 1000
  const target = canDrift ? SPEED : 0
  const decay = Math.exp(-seconds / EASING_SECONDS)
  const velocity = immediateStop ? 0 : target + (state.velocity - target) * decay
  const distance = immediateStop ? 0 : target * seconds + (state.velocity - target) * EASING_SECONDS * (1 - decay)
  let offset = state.offset + distance
  if (canWrap && width > 0) {
    const total = state.scrollLeft + offset
    if (total < width || total >= width * 2) {
      const wrapped = width + ((total - width) % width + width) % width
      offset += wrapped - total
    }
  }
  return { offset, velocity }
}
