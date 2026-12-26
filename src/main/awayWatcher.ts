import { LONG_AWAY_MINUTES, type AwaySettings } from '@shared/types'
import type { TimerEngine } from './timers'

const MINUTE = 60_000

/** What the watcher needs from the Mac. Passed in, so hours away can be tested in a moment. */
interface Mac {
  now: () => number
  /** Seconds since the mouse or keyboard was last touched. */
  idleSeconds: () => number
  /** Whether an app (a video, a call) is asking macOS to keep the screen on. */
  screenKeptOn: () => Promise<boolean>
}

// Why: reminders that go off to an empty chair are noise, and you come back to a countdown that
// ran without you.
/** Decides whether you're at the Mac, and tells the clocks to wait or carry on. */
export class AwayWatcher {
  private locked = false
  private asleep = false
  /** When a video or call was last seen. It counts like a touch of the mouse. */
  private lastKeptOn = 0
  private checking = false

  constructor(
    private engine: TimerEngine,
    private settings: AwaySettings,
    private mac: Mac
  ) {}

  setSettings(settings: AwaySettings): void {
    this.settings = settings
    this.check()
  }

  setLocked(locked: boolean): void {
    this.locked = locked
    this.check()
  }

  setAsleep(asleep: boolean): void {
    this.asleep = asleep
    this.check()
  }

  /** Runs every second, and before any button in the panel does its work. */
  check(): void {
    if (!this.settings.enabled) return this.engine.endAway(false)
    // Why: a locked or sleeping Mac is a sure sign, so there's no need to wait.
    if (this.locked || this.asleep) return this.engine.startAway(this.mac.now())
    if (!this.idleTooLong()) {
      const long = this.engine.awayFor() >= LONG_AWAY_MINUTES * MINUTE
      return this.engine.endAway(long && this.settings.freshAfterLong)
    }
    if (this.engine.isAway() || this.checking) return
    if (!this.settings.countMedia) return this.engine.startAway(this.lastActive())

    this.checking = true
    this.mac.screenKeptOn().then((keptOn) => {
      this.checking = false
      if (keptOn) this.lastKeptOn = this.mac.now()
      // You may have come back, or switched this off, while we were asking.
      else if (this.settings.enabled && this.idleTooLong()) this.engine.startAway(this.lastActive())
    })
  }

  private lastActive(): number {
    const lastTouch = this.mac.now() - this.mac.idleSeconds() * 1000
    return this.settings.countMedia ? Math.max(lastTouch, this.lastKeptOn) : lastTouch
  }

  private idleTooLong(): boolean {
    return this.mac.now() - this.lastActive() >= this.settings.afterMinutes * MINUTE
  }
}
