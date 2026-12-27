import type { CSSProperties } from 'react'
import type { TimerAction, TimerSnapshot } from '@shared/types'
import { formatCountdown, progressOf, recentlyFired } from '../lib/time'
import { PauseIcon, PlayIcon, ResetIcon } from './Icons'
import { ReminderIcon } from './ReminderIcon'

// Ring gauge geometry (SVG units; drawn at 30x30 px).
const SIZE = 30
const STROKE = 3
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
// Why: if the panel is open when a reminder goes off, a short glow shows which one it was.
/** How long a row glows after its reminder goes off. */
const GLOW_MS = 2500

interface Props {
  timers: TimerSnapshot[]
  onAction: (id: string, action: TimerAction) => void
}

// Why: the first version used tall cards, and four reminders filled most of the screen. One row
// each is about 55% shorter, with the details kept for when you reach for them. Reset stays
// visible because it was hard to find when it was hidden.
/**
 * List view: one compact row per reminder. A ring gauge with the reminder's
 * icon, its name, the countdown and pause/play. Hovering (or tabbing into) a
 * row opens a second line with how often it repeats and Snooze (it stays open
 * after a reminder goes off). Reset sits beside pause/play on every row.
 */
export function ListView({ timers, onAction }: Props) {
  return (
    <div className="list-wrap">
      <div className="list">
        {timers.map((t, i) => (
          <ListRow key={t.id} index={i} timer={t} onAction={(action) => onAction(t.id, action)} />
        ))}
      </div>
    </div>
  )
}

// Why: the settings of a reminder in one plain line, so you can check them without opening Edit
// reminders.
function detailLine(t: TimerSnapshot): string {
  const minutes = Math.round(t.durationMs / 60_000)
  if (t.status === 'cooldown') return `then every ${minutes} min`
  const prefix =
    t.status === 'paused' ? 'Paused · ' : t.status === 'stopped' ? 'Stopped · ' : t.snoozed ? 'Snoozed · ' : ''
  // Show the cooldown before it happens, so it's clear it's set.
  const breakMin = Math.round(t.cooldownMs / 60_000)
  const cooldown = breakMin > 0 ? ` + ${breakMin} min break` : ''
  return `${prefix}every ${minutes} min${cooldown}`
}

/** One reminder's row. The tutorial uses it too. */
export function ListRow({
  timer: t,
  index,
  onAction
}: {
  timer: TimerSnapshot
  index: number
  onAction: (a: TimerAction) => void
}) {
  const running = t.status === 'running'
  const cooldown = t.status === 'cooldown'
  const offered = recentlyFired(t)
  const justFired = t.lastFiredAt !== null && Date.now() - t.lastFiredAt < GLOW_MS

  return (
    <section
      className={`lrow ${running || cooldown ? '' : 'is-idle'} ${cooldown ? 'is-cooldown' : ''} ${offered ? 'is-offered' : ''} ${justFired ? 'just-fired' : ''}`}
      aria-label={t.label}
      style={{ '--i': index } as CSSProperties}
    >
      <span className="lring" aria-hidden="true">
        <svg className="lring-gauge" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <circle
            className="lring-track"
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE}
            pathLength={100}
          />
          <circle
            className="lring-fill"
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progressOf(t))}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </svg>
        <span className="lring-icon">
          <ReminderIcon icon={t.icon} size={14} />
        </span>
      </span>

      <span className="lrow-name" title={t.label}>
        <span className="lrow-name-text">{t.label}</span>
        {cooldown && <span className="break-pill">On break</span>}
      </span>

      <span
        className="lrow-time"
        role="timer"
        aria-live="off"
        aria-label={cooldown ? `Break, ${formatCountdown(t.remainingMs)} left` : undefined}
      >
        {formatCountdown(t.remainingMs)}
      </span>

      <div className="lrow-actions">
        <button
          type="button"
          className="lrow-reset"
          onClick={() => onAction('reset')}
          aria-label={`Reset ${t.label}`}
          title="Reset"
        >
          <ResetIcon />
        </button>
        <button
          type="button"
          className="lrow-toggle"
          onClick={() => onAction(running ? 'pause' : 'start')}
          aria-label={cooldown ? `End break and start ${t.label} now` : `${running ? 'Pause' : 'Start'} ${t.label}`}
          title={cooldown ? 'End break, start now' : running ? 'Pause' : 'Start'}
        >
          {running ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>

      <div className="lrow-detail">
        <span className="lrow-detail-text">{detailLine(t)}</span>
        {/* Snooze only makes sense while it's counting down. When paused, stopped or on a break it's left out, not greyed out. */}
        {running && (
          <>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="lrow-snooze"
              onClick={() => onAction('snooze')}
              title="Remind me again in 5 minutes"
              aria-label={`Snooze ${t.label} for 5 minutes`}
            >
              Snooze 5 min
            </button>
          </>
        )}
      </div>
    </section>
  )
}
