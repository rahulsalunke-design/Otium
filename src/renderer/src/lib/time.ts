import { MAX_MINUTES, MIN_MINUTES, SNOOZE_OFFER_MS, type TimerSnapshot } from '@shared/types'

// Why: each view shows time at the detail it needs. All the wording lives here so the same time
// never reads two ways.
/** 23:46 style, for the List view. */
export function formatCountdown(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

/** The time left in focus: 23:46 under an hour, "14h 20m" beyond it (seconds would only be noise). */
export function formatFocusLeft(ms: number): string {
  if (ms < 3_600_000) return formatCountdown(ms)
  const m = Math.ceil(ms / 60_000)
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`
}

// Why: for finishing work in the evening. The 3 hour rule covers late nights: at 6:00 in the
// morning, "tomorrow" shouldn't mean two hours from now.
/** "Until tomorrow" ends at 8:00 in the morning, the next one that is at least 3 hours away. */
export const TOMORROW_HOUR = 8
export function untilTomorrow(now = new Date()): { at: Date; minutes: number } {
  const at = new Date(now)
  at.setHours(TOMORROW_HOUR, 0, 0, 0)
  if (at.getTime() - now.getTime() < 3 * 3_600_000) at.setDate(at.getDate() + 1)
  return { at, minutes: Math.ceil((at.getTime() - now.getTime()) / 60_000) }
}

/** "24 min" or "1h 5m", for the Glance view: minutes are enough at a glance. */
export function formatMinutes(ms: number): string {
  const m = Math.max(1, Math.ceil(ms / 60_000))
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60)
  const rest = m % 60
  return rest ? `${h}h ${rest}m` : `${h}h`
}

// Why: one number drives the rings in both the List and Glance views, so they always match.
/** How much of the current countdown is left, 0 to 1. */
export function progressOf(t: TimerSnapshot): number {
  return t.cycleMs > 0 ? Math.min(1, Math.max(0, t.remainingMs / t.cycleMs)) : 0
}

// Why: if you missed the notification, the panel still offers Snooze, but not so long that it
// no longer makes sense.
/** True for a little while after a reminder went off, while Snooze is offered. */
export function recentlyFired(t: TimerSnapshot): boolean {
  return t.lastFiredAt !== null && Date.now() - t.lastFiredAt < SNOOZE_OFFER_MS
}

// Why: − and + move in steps of five, because people think in fives for this (20, 25,
// 30). Any whole number can still be typed in Edit reminders.
const STEP = 5
/** The next time up or down on the five-minute grid (e.g. 47 → 50 or 45), within the allowed range. */
export function stepMinutes(minutes: number, delta: number): number {
  const next = delta > 0 ? Math.floor(minutes / STEP) * STEP + STEP : Math.ceil(minutes / STEP) * STEP - STEP
  return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, next))
}
