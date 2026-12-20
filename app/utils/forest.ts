// Shared helpers for the hand-drawn forest art. Seeded so the server and the browser draw the same shapes.
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const r1 = (n: number) => Math.round(n * 10) / 10

// A point and its direction along a quadratic curve.
export function quad(p0: number[], p1: number[], p2: number[], t: number) {
  const u = 1 - t
  const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0]
  const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]
  const dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
  const dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
  return { x, y, a: Math.atan2(dy, dx) }
}
