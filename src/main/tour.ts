import { EventEmitter } from 'node:events'
import {
  DEFAULT_ICON,
  DEFAULT_SOUND,
  TOUR_LAST_STEP,
  TOUR_START_MINUTES,
  TOUR_YOURS_STEP,
  type Reminder,
  type TimerSnapshot,
  type TourAction,
  type TourState
} from '@shared/types'
import { TimerEngine } from './timers'

// Why: the practice reminder is a real reminder on a clock of its own. People see exactly how
// Otium behaves, and their own reminders are never touched, however often they replay it.
const PRACTICE: Reminder = {
  id: 'practice',
  label: 'Practice',
  minutes: 1,
  enabled: true,
  builtIn: false,
  sound: DEFAULT_SOUND,
  icon: DEFAULT_ICON,
  autoStart: true,
  cooldown: 0,
  fullScreen: false
}
const MAX_PRACTICE_MINUTES = 10

interface TourEvents {
  change: [state: TourState]
  /** The practice reminder went off. */
  fired: []
  /** Finished or skipped. */
  done: []
}

// Why: it lives here and not in the panel, because the countdown has to carry on (and go off)
// while the panel is closed.
/** The first-run tutorial: which step you're on, and the practice reminder. */
export class Tour extends EventEmitter<TourEvents> {
  private step: number | null = null
  private minutes = TOUR_START_MINUTES
  private tried = false
  private snoozed = false
  private clock: TimerEngine | null = null
  /** The practice reminder as it was when it went off, so it doesn't keep counting on screen. */
  private rang: TimerSnapshot | null = null

  constructor(private now: () => number = Date.now) {
    super()
  }

  state(): TourState {
    return {
      step: this.step,
      minutes: this.minutes,
      timer: this.rang ?? this.clock?.snapshot()[0] ?? null,
      tried: this.tried,
      snoozed: this.snoozed
    }
  }

  /** Starts from the first step, also when it's already running. */
  begin(): void {
    this.dropClock()
    this.minutes = TOUR_START_MINUTES
    this.tried = false
    this.snoozed = false
    this.rang = null
    this.goTo(0)
  }

  // Why: each button only works on its own step, so a late or double click can't skip ahead or
  // start two clocks.
  act(action: TourAction): void {
    if (action === 'begin') return this.begin()
    if (this.step === null) return
    if (action === 'skip') return this.finish()
    if (action === 'back') return this.back()

    if (this.step === 0 && action === 'next') this.goTo(1)
    else if (this.step === 1) this.setTime(action)
    else if (this.step === 2) this.practise(action)
    else if (this.step === 3) {
      if (action === 'next') this.goTo(TOUR_YOURS_STEP)
      else if (action === 'snooze') {
        this.snoozed = true
        this.changed()
      }
    } else if (action === 'next') {
      if (this.step === TOUR_LAST_STEP) this.finish()
      else this.goTo(this.step + 1)
    }
  }

  // Why: it's easy to press Next before you've read the step. Going back from "it went off"
  // starts a fresh practice minute, since there is nothing left to count.
  private back(): void {
    if (this.step === null || this.step === 0) return
    if (this.step === 3) {
      this.tried = false
      return this.startClock()
    }
    if (this.step === 2) this.dropClock()
    this.goTo(this.step - 1)
  }

  private setTime(action: TourAction): void {
    if (action === 'fewer') this.minutes = Math.max(1, this.minutes - 1)
    else if (action === 'more') this.minutes = Math.min(MAX_PRACTICE_MINUTES, this.minutes + 1)
    else if (action === 'next' && this.minutes === 1) return this.startClock()
    this.changed()
  }

  private practise(action: TourAction): void {
    if (action === 'fire') return this.ring()
    if (action === 'pause') {
      this.tried = true
      this.clock?.pause(PRACTICE.id)
    } else if (action === 'play') this.clock?.start(PRACTICE.id)
    else if (action === 'reset') this.clock?.reset(PRACTICE.id)
  }

  private startClock(): void {
    this.dropClock()
    this.rang = null
    this.snoozed = false
    this.clock = new TimerEngine(this.now)
    this.clock.setReminders([PRACTICE])
    this.clock.on('change', () => this.changed())
    this.clock.on('fired', () => this.ring())
    this.clock.begin()
    this.goTo(2)
  }

  private ring(): void {
    const timer = this.clock?.snapshot()[0]
    this.dropClock()
    const ms = PRACTICE.minutes * 60_000
    if (timer) {
      this.rang = { ...timer, status: 'running', cycleMs: ms, remainingMs: ms, endsAt: null, lastFiredAt: this.now() }
    }
    this.goTo(3)
    this.emit('fired')
  }

  private finish(): void {
    this.dropClock()
    this.rang = null
    this.step = null
    this.changed()
    this.emit('done')
  }

  private dropClock(): void {
    this.clock?.stop()
    this.clock?.removeAllListeners()
    this.clock = null
  }

  private goTo(step: number): void {
    this.step = step
    this.changed()
  }

  private changed(): void {
    this.emit('change', this.state())
  }
}
