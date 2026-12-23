import type { CSSProperties } from 'react'
import type { TimerAction, TimerSnapshot } from '@shared/types'
import { formatMinutes, progressOf, recentlyFired } from '../lib/time'
import { PauseIcon, PlayIcon } from './Icons'
import { ReminderIcon } from './ReminderIcon'

// Ring geometry (SVG units; the ring is drawn at 72x72 px).
const SIZE = 72
const STROKE = 5
const RADIUS = (SIZE - STROKE) / 2 - 1
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

interface Props {
  timers: TimerSnapshot[]
  onAction: (id: string, action: TimerAction) => void
}

// Why: reading names and exact seconds takes effort. Most of the time you only want to know
// "how long until the next one?", and a ring answers that without reading.
/**
 * Glance view: a compact grid where each reminder is a ring around its icon.
 * The ring empties like a clock as the time runs down; the exact seconds live
 * in the List view.
 */
export function GlanceView({ timers, onAction }: Props) {
  return (
    <div className="glance-grid">
      {timers.map((t, i) => (
        <GlanceTile key={t.id} index={i} timer={t} onAction={(action) => onAction(t.id, action)} />
      ))}
    </div>
  )
}

// Why: the pause/play button stays hidden until you hover or tab to a tile, so at rest the grid
// is only icons and rings.
function GlanceTile({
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
  const progress = progressOf(t)
  const status =
    t.status === 'paused'
      ? 'Paused'
      : t.status === 'stopped'
        ? 'Stopped'
        : cooldown
          ? `Break · ${formatMinutes(t.remainingMs)}`
          : formatMinutes(t.remainingMs)
  // Why: Snooze is only offered here right after a reminder goes off, to keep the tiles quiet
  // the rest of the time.
  // During the break, show the break time rather than Snooze.
  const fired = recentlyFired(t) && running

  return (
    <section
      className={`glance-tile ${running || cooldown ? '' : 'is-idle'} ${cooldown ? 'is-cooldown' : ''}`}
      style={{ '--i': index } as CSSProperties}
      aria-label={`${t.label}, ${
        cooldown
          ? `on a break, ${formatMinutes(t.remainingMs)} left`
          : running
            ? `${formatMinutes(t.remainingMs)} left`
            : status.toLowerCase()
      }`}
    >
      <div className="ring-wrap">
        <svg className="ring" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <circle className="ring-track" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} strokeWidth={STROKE} pathLength={100} />
          <circle
            className="ring-fill"
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </svg>
        <span className="ring-icon">
          <ReminderIcon icon={t.icon} size={26} />
        </span>
        {/* Shows on hover or keyboard focus, in place of the icon. */}
        <button
          type="button"
          className="ring-action"
          onClick={() => onAction(running ? 'pause' : 'start')}
          aria-label={cooldown ? `End break and start ${t.label} now` : `${running ? 'Pause' : 'Start'} ${t.label}`}
          title={cooldown ? 'End break, start now' : running ? 'Pause' : 'Start'}
        >
          {running ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>

      <div
        className="glance-label"
        title={
          t.cooldownMs > 0 ? `${t.label}: ${Math.round(t.cooldownMs / 60_000)} min break after it goes off` : t.label
        }
      >
        {t.label}
      </div>
      {fired ? (
        <button type="button" className="text-button glance-snooze" onClick={() => onAction('snooze')}>
          Snooze
        </button>
      ) : (
        <div className="glance-time">
          {cooldown && <span className="break-pill">Break</span>}
          {cooldown ? formatMinutes(t.remainingMs) : status}
        </div>
      )}
    </section>
  )
}
