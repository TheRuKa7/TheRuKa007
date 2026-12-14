/**
 * Motion Director — centralizes timing tokens, damping helpers, and reduced-motion rules.
 * Keeps frame-by-frame interpolation outside React's render cycle.
 */

export const MOTION_TIMINGS = {
  feedbackMs: 140,
  contentMs: 340,
  cameraMs: 750,
  sceneMaxMs: 1150,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number
): number {
  if (deltaSeconds <= 0) return current;
  return current + (target - current) * (1 - Math.exp(-lambda * deltaSeconds));
}

export function getEffectiveDuration(
  ms: number,
  reducedMotion: boolean
): number {
  return reducedMotion ? 0 : ms;
}
