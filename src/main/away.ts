import { execFile } from 'node:child_process'
import { powerMonitor } from 'electron'
import type { AwaySettings } from '@shared/types'
import type { TimerEngine } from './timers'
import { AwayWatcher } from './awayWatcher'

// Why: someone watching a film or listening in a call touches nothing, but they're still
// sitting there. Apps that play video or run calls ask macOS to keep the screen on, and anyone
// may read that list, so no permission is needed. Otium learns only that something asked.
function screenKeptOn(): Promise<boolean> {
  return new Promise((resolve) => {
    execFile('/usr/bin/pmset', ['-g', 'assertions'], { timeout: 3000 }, (error, out) => {
      resolve(!error && /^\s*(PreventUserIdleDisplaySleep|NoDisplaySleepAssertion)\s+[1-9]/m.test(out))
    })
  })
}

/** Connects the away watcher to this Mac: idle time, screen lock and sleep. */
export function setupAway(engine: TimerEngine, settings: AwaySettings): AwayWatcher {
  const watcher = new AwayWatcher(engine, settings, {
    now: Date.now,
    idleSeconds: () => powerMonitor.getSystemIdleTime(),
    screenKeptOn
  })
  powerMonitor.on('lock-screen', () => watcher.setLocked(true))
  powerMonitor.on('unlock-screen', () => watcher.setLocked(false))
  powerMonitor.on('suspend', () => watcher.setAsleep(true))
  powerMonitor.on('resume', () => watcher.setAsleep(false))
  setInterval(() => watcher.check(), 1000)
  return watcher
}
