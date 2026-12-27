import { Notification } from 'electron'
import { BUILT_IN_COPY, SNOOZE_MINUTES, type TimerSnapshot } from '@shared/types'

interface NotifierOptions {
  onSnooze: (id: string) => void
  onClick: () => void
}

// Why: the built-in reminders can suggest something useful ("Look at something 20 feet away").
// For your own reminders Otium only knows the name, so it doesn't invent advice.
/** Built-in reminders have their own wording; custom ones use their name. */
function copyFor(timer: TimerSnapshot): { title: string; body: string } {
  const builtIn = timer.builtIn ? BUILT_IN_COPY[timer.id] : undefined
  const minutes = Math.round(timer.durationMs / 60_000)
  const copy = builtIn ?? { title: timer.label, body: `It's been ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.` }
  // With a cooldown, say when the next countdown starts so there's no rush.
  const breakMin = Math.round(timer.cooldownMs / 60_000)
  if (timer.status === 'cooldown' && breakMin > 0) {
    return { ...copy, body: `${copy.body} The next countdown starts in ${breakMin} min.` }
  }
  return copy
}

// Why: the nudge has to reach you while the panel is closed and you're working in another app.
// Snooze is on the notification itself, so "not right now" doesn't mean opening Otium.
/** Shows the macOS notification when a reminder goes off. */
export function createNotifier({ onSnooze, onClick }: NotifierOptions) {
  // Hold a reference to each notification, otherwise it can be cleaned up from
  // memory and its buttons stop responding.
  const live = new Map<string, Notification>()

  return function notify(timer: TimerSnapshot): void {
    if (!Notification.isSupported()) return

    const { id } = timer
    // Why: replace the older notification for this reminder, so they don't pile up while you're
    // away from the desk.
    live.get(id)?.close()
    const n = new Notification({
      ...copyFor(timer),
      // Otium plays its own sound (see sounds.ts), so the notification itself stays quiet.
      silent: true,
      actions: [{ type: 'button', text: `Snooze ${SNOOZE_MINUTES} min` }]
    })
    n.on('action', () => onSnooze(id))
    n.on('click', onClick)
    n.on('close', () => {
      if (live.get(id) === n) live.delete(id)
    })
    live.set(id, n)
    n.show()
  }
}

// Why: without this, reminders would start appearing again with no explanation.
/** Tells you focus ran out and the timers are back (they start fresh). */
export function notifyFocusEnded(onClick: () => void): void {
  if (!Notification.isSupported()) return
  const n = new Notification({ title: 'Focus ended', body: 'Your timers started fresh.', silent: true })
  n.on('click', onClick)
  n.show()
}

// Why: the tutorial shows a real notification, so people know what to look for. It's also when
// macOS asks whether Otium may send them, which makes sense at that moment.
/** The tutorial's practice reminder. Returns a way to clear it. */
export function notifyPractice(onSnooze: () => void, onClick: () => void): () => void {
  if (!Notification.isSupported()) return () => {}
  const n = new Notification({
    title: 'Practice reminder',
    body: 'This is how Otium nudges you.',
    silent: true,
    actions: [{ type: 'button', text: `Snooze ${SNOOZE_MINUTES} min` }]
  })
  n.on('action', onSnooze)
  n.on('click', onClick)
  n.show()
  return () => n.close()
}
