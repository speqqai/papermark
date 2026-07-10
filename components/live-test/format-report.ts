import { normalizeDurationMs } from "./normalize-duration";

/**
 * Formats a labeled duration for live-test report output, e.g.
 * `ingest: 12s`. Durations are normalized to whole seconds first.
 */
export function formatDurationReport(label: string, durationMs: number): string {
  return `${label}: ${normalizeDurationMs(durationMs)}s`;
}

// touched during live force-push probe
