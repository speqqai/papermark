/**
 * Normalizes a millisecond duration into whole seconds, clamping negative or
 * non-finite input to zero. Shared by the live-test report formatter.
 */
export function normalizeDurationMs(durationMs: number): number {
  if (!Number.isFinite(durationMs) || durationMs <= 0) return 0;
  return Math.round(durationMs / 1000);
}
