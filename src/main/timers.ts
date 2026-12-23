import { EventEmitter } from 'node:events'
import { SNOOZE_MINUTES, type FocusState, type IconId, type Reminder, type SoundId, type TimerSnapshot, type TimerStatus } from '@shared/types'

const MINUTE = 60_000
// Why: the countdowns show seconds, so check once a second.
const TICK_MS = 1000

interface TimerState {
  id: string
  label: string
  builtIn: boolean
  sound: SoundId
  icon: IconId
  status: TimerStatus
  durationMs: number
  /** Break after it goes off before counting again (0 = none). */
  cooldownMs: number
  cycleMs: number
  /** Time left when paused or stopped. */
  remainingMs: number
  /** Absolute end time while running (or end of the break in cooldown). Storing the end time (not a counter) keeps it accurate across sleep. */
  endsAt: number | null
  snoozed: boolean
  lastFiredAt: number | null
}

interface TimerEvents {
  /** A countdown reached zero. The timer has already restarted (or started its cooldown break). */
  fired: [timer: TimerSnapshot, wasSnooze: boolean]
  /** Something changed, or a second passed. */
  change: [timers: TimerSnapshot[]]
  /** Focus mode started, was changed or ended (`endedByTimer`: its time ran out). */
  focus: [state: FocusState, endedByTimer: boolean]
}

// Why: each reminder has its own rhythm (eyes every 20 min, standing every 45), so there's one
// independent clock per reminder instead of a single shared timer.
/**
 * The reminder clocks, one per switched-on reminder. Lives in the main process
 * so it keeps running while the panel is closed.
 *
 * v2 hooks: `pauseAll` / `resumeAll` are for idle detection (powerMonitor),
 * and anything that should happen on a reminder (a full-screen break overlay)
 * can listen to the `fired` event next to the notifier.
 */
export class TimerEngine extends EventEmitter<TimerEvents> {
  /** Kept in the same order as the reminders list. */
  private timers = new Map<string, TimerState>()
  private interval: NodeJS.Timeout | null = null
  private pausedByAll = new Set<string>()
  /** Focus mode: every timer that was counting is held (paused) until it ends. */
  private focus: { endsAt: number | null; held: Set<string> } | null = null

  // Why: the time source can be swapped, so hours of countdowns can be tested without waiting
  // for them.
  constructor(private now: () => number = Date.now) {
    super()
  }

  begin(): void {
    if (this.interval) return
    this.interval = setInterval(() => this.tick(), TICK_MS)
  }

  stop(): void {
    if (this.interval) clearInterval(this.interval)
    this.interval = null
  }

  has(id: string): boolean {
    return this.timers.has(id)
  }

  snapshot(): TimerSnapshot[] {
    return [...this.timers.values()].map((t) => this.snap(t))
  }

  // Why: editing one reminder shouldn't reset the others. Existing clocks are kept and updated;
  // only a changed interval restarts, because its old countdown no longer means anything.
  /**
   * Brings the clocks in line with the reminders list: switched-on reminders
   * get a clock (new ones start straight away, except at launch for reminders
   * that wait for ▶), switched-off or deleted ones
   * lose theirs, and a changed interval restarts that clock.
   */
  setReminders(reminders: Reminder[], options: { atLaunch?: boolean } = {}): void {
    const next = new Map<string, TimerState>()
    for (const r of reminders) {
      if (!r.enabled) continue
      const durationMs = r.minutes * MINUTE
      const existing = this.timers.get(r.id)
      if (existing) {
        existing.label = r.label
        existing.sound = r.sound
        existing.icon = r.icon
        existing.cooldownMs = r.cooldown * MINUTE
        if (existing.durationMs !== durationMs) {
          existing.durationMs = durationMs
          this.restart(existing)
        }
        next.set(r.id, existing)
      } else {
        const t: TimerState = {
          id: r.id,
          label: r.label,
          builtIn: r.builtIn,
          sound: r.sound,
          icon: r.icon,
          status: 'stopped',
          durationMs,
          cooldownMs: r.cooldown * MINUTE,
          cycleMs: durationMs,
          remainingMs: durationMs,
          endsAt: null,
          snoozed: false,
          lastFiredAt: null
        }
        // When Otium opens, a reminder set to "Start when Otium opens" off waits for ▶.
        // Reminders added or switched on while you're using the app start straight away.
        if (!options.atLaunch || r.autoStart) this.run(t)
        next.set(r.id, t)
      }
    }
    for (const id of this.pausedByAll) if (!next.has(id)) this.pausedByAll.delete(id)
    this.timers = next
    // A reminder added or retimed during focus waits like the rest.
    this.focus?.held.forEach((id) => !next.has(id) && this.focus?.held.delete(id))
    this.holdRunning()
    this.changed()
  }

  /** Starts or resumes. During a cooldown break, skips the rest of the break and starts the full countdown now. */
  start(id: string): void {
    const t = this.get(id)
    if (t.status === 'running') return
    if (t.status === 'cooldown') this.beginCycle(t, this.now())
    else this.run(t)
    this.changed()
  }

  pause(id: string): void {
    const t = this.get(id)
    if (t.status !== 'running' || t.endsAt === null) return
    t.remainingMs = Math.max(0, t.endsAt - this.now())
    t.endsAt = null
    t.status = 'paused'
    this.changed()
  }

  // Why: for when you already took the break on your own and want the full time again.
  /** Back to the full length. Keeps counting if it was running; otherwise waits. */
  reset(id: string): void {
    this.restart(this.get(id))
    this.changed()
  }

  // Why: you're often mid-sentence when a reminder goes off. A short delay is better than
  // ignoring it until the next round.
  /** "Remind me again in 5 minutes", then the normal rhythm resumes. */
  snooze(id: string): void {
    const t = this.get(id)
    // A paused or stopped reminder isn't counting, so there is nothing to put off (and snoozing would start it).
    if (t.status === 'paused' || t.status === 'stopped') return
    const ms = SNOOZE_MINUTES * MINUTE
    t.cycleMs = ms
    t.remainingMs = ms
    t.endsAt = this.now() + ms
    t.status = 'running'
    t.snoozed = true
    t.lastFiredAt = null
    this.changed()
  }

  /** v2: pause everything that is running (e.g. when the Mac goes idle). */
  pauseAll(): void {
    for (const t of this.timers.values()) {
      if (t.status === 'running') {
        this.pausedByAll.add(t.id)
        this.pause(t.id)
      }
    }
  }

  /** v2: resume only what `pauseAll` paused. */
  resumeAll(): void {
    for (const id of this.pausedByAll) if (this.timers.has(id)) this.start(id)
    this.pausedByAll.clear()
  }

  focusState(): FocusState {
    return { active: this.focus !== null, endsAt: this.focus?.endsAt ?? null }
  }

  // Why: pausing reminders one by one before a meeting is too much effort in the moment. You
  // choose the length up front, so you can't forget to turn them back on.
  /** Pauses everything that is counting, for `minutes` (null = until `endFocus`). Calling it again changes the length. */
  startFocus(minutes: number | null): void {
    const endsAt = minutes === null ? null : this.now() + minutes * MINUTE
    if (this.focus) this.focus.endsAt = endsAt
    else this.focus = { endsAt, held: new Set() }
    this.holdRunning()
    this.emit('focus', this.focusState(), false)
    this.changed()
  }

  /** Ends focus. Every timer it held starts again fresh, from its full length (a meeting makes the old countdown meaningless). */
  endFocus(endedByTimer = false): void {
    if (!this.focus) return
    const { held } = this.focus
    this.focus = null
    const now = this.now()
    for (const id of held) {
      const t = this.timers.get(id)
      if (t) this.beginCycle(t, now)
    }
    this.emit('focus', this.focusState(), endedByTimer)
    this.changed()
  }

  // Why: focus promises that nothing goes off, so breaks are held too, and so is any reminder
  // you add while it's on.
  /** During focus, pauses anything counting and remembers it. Paused timers show their full length, since that is where they restart. */
  private holdRunning(): void {
    if (!this.focus) return
    for (const t of this.timers.values()) {
      if (t.status !== 'running' && t.status !== 'cooldown') continue
      this.focus.held.add(t.id)
      t.status = 'paused'
      t.endsAt = null
      t.cycleMs = t.durationMs
      t.remainingMs = t.durationMs
      t.snoozed = false
    }
  }

  private run(t: TimerState): void {
    t.endsAt = this.now() + t.remainingMs
    t.status = 'running'
  }

  // Why: going off, ending a break and ending focus all start a new round. One shared step
  // keeps them behaving the same.
  /** The full countdown, starting at `now` (after a reminder, or when a break ends). */
  private beginCycle(t: TimerState, now: number): void {
    t.cycleMs = t.durationMs
    t.remainingMs = t.durationMs
    t.endsAt = now + t.durationMs
    t.status = 'running'
    t.snoozed = false
  }

  private restart(t: TimerState): void {
    const wasRunning = t.status === 'running' || t.status === 'cooldown'
    t.cycleMs = t.durationMs
    t.remainingMs = t.durationMs
    t.snoozed = false
    t.lastFiredAt = null
    if (wasRunning) {
      t.endsAt = this.now() + t.durationMs
      t.status = 'running'
    } else {
      t.endsAt = null
      t.status = 'stopped'
    }
  }

  // Why: this is the heartbeat. It compares the clock with each end time instead of counting
  // down, so a slow second or a sleeping Mac can't make a reminder drift.
  private tick(): void {
    const now = this.now()
    if (this.focus?.endsAt != null && now >= this.focus.endsAt) this.endFocus(true)
    for (const t of this.timers.values()) {
      if (t.endsAt === null || now < t.endsAt) continue
      if (t.status === 'cooldown') {
        // The break is over: count down again, quietly.
        this.beginCycle(t, now)
        continue
      }
      if (t.status !== 'running') continue
      const wasSnooze = t.snoozed
      t.lastFiredAt = now
      // Why: in usability testing, people came back from a break to find the next countdown
      // already running. The cooldown makes the reminder wait for you.
      if (t.cooldownMs > 0) {
        // Give the person time to take the break before the next countdown starts.
        t.status = 'cooldown'
        t.cycleMs = t.cooldownMs
        t.remainingMs = t.cooldownMs
        t.endsAt = now + t.cooldownMs
        t.snoozed = false
      } else {
        // Auto-restart with the full length.
        this.beginCycle(t, now)
      }
      this.emit('fired', this.snap(t), wasSnooze)
    }
    this.changed()
  }

  // Why: the rest of the app gets a copy with the time left already worked out, so it can't
  // change the real clock by accident.
  private snap(t: TimerState): TimerSnapshot {
    const counting = t.status === 'running' || t.status === 'cooldown'
    const remainingMs = counting && t.endsAt !== null ? Math.max(0, t.endsAt - this.now()) : t.remainingMs
    return { ...t, remainingMs }
  }

  private changed(): void {
    this.emit('change', this.snapshot())
  }

  private get(id: string): TimerState {
    const t = this.timers.get(id)
    if (!t) throw new Error(`Unknown timer: ${id}`)
    return t
  }
}
