import { useEffect, useRef } from 'react'
import { themeForTime } from '@shared/types'
import { useTimers } from '../hooks/useTimers'
import { formatCountdown } from '../lib/time'
import { ReminderIcon } from './ReminderIcon'

const SIZE = 180
const STROKE = 7
const RADIUS = (SIZE - STROKE) / 2 - 1

// Why: a break you can't miss but can always leave. It shows only what helps you rest: what the
// break is for, how long is left, and two clear ways out.
/**
 * The full-screen break: a soft grey layer over everything, with the
 * reminder, a breathing ring of dots and the time left. Nothing to type;
 * Esc or Close hides it, and it closes by itself when the break ends.
 */
export function BreakScreen({ id }: { id: string }) {
  const timers = useTimers()
  const closeRef = useRef<HTMLButtonElement>(null)
  const t = timers?.find((x) => x.id === id)

  useEffect(() => {
    document.documentElement.dataset.break = ''
    window.otium.getAppearance().then((a) => {
      document.documentElement.dataset.theme = a.theme === 'follow-day' ? themeForTime(new Date()) : a.theme
    })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') window.otium.closeBreak()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (t) closeRef.current?.focus()
  }, [Boolean(t)])

  // Why: for the instant before the times arrive (or after the break ends), show the plain grey
  // layer rather than wrong or empty numbers.
  if (!t || t.status !== 'cooldown') return <div className="break-screen" />

  const every = Math.round(t.durationMs / 60_000)
  const breakMin = Math.round(t.cooldownMs / 60_000)

  return (
    <main className="break-screen" role="dialog" aria-modal="true" aria-labelledby="break-title">
      <div className="break-body">
        <div className="break-ring">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
            <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} strokeWidth={STROKE} pathLength={100} />
          </svg>
          <span className="break-icon">
            <ReminderIcon icon={t.icon} size={56} />
          </span>
        </div>

        <span className="break-pill">On break</span>
        <h1 id="break-title" className="break-title">
          {t.label}
        </h1>
        <div className="break-time" role="timer" aria-live="off" aria-label={`${formatCountdown(t.remainingMs)} left`}>
          {formatCountdown(t.remainingMs)}
        </div>
        <p className="break-note">
          A {breakMin} min break. The next {every} min countdown starts when it ends.
        </p>

        <div className="break-actions">
          <button ref={closeRef} type="button" className="button" onClick={() => window.otium.closeBreak()}>
            Close <kbd>Esc</kbd>
          </button>
          <button type="button" className="button primary" onClick={() => window.otium.timerAction(t.id, 'start')}>
            End break, start now
          </button>
        </div>
      </div>
    </main>
  )
}
