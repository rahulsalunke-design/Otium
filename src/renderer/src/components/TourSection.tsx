import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  DEFAULT_ICON,
  MAX_MINUTES,
  MIN_MINUTES,
  TOUR_LAST_STEP,
  type IconId,
  type Reminder,
  type TourState
} from '@shared/types'
import { stepMinutes } from '../lib/time'
import { ListRow } from './ListView'
import { ReminderIcon } from './ReminderIcon'

const act = window.otium.tourAct

// Why: people learn a tool by using it, so every step has one thing to do, on the same rows and
// buttons they'll use later.
/** The first-run tutorial's steps that sit inside the panel (the spotlight steps are in TourSpotlight). */
export function TourSection({ tour }: { tour: TourState }) {
  const { step, minutes, timer, tried, snoozed } = tour
  const running = timer?.status === 'running'

  let title: string
  let body: string
  let middle: ReactNode = null
  let action: ReactNode

  if (step === 0) {
    title = 'Otium lives up here'
    body = 'Look for this icon in your menu bar. Click it any time to see your timers.'
    action = <Primary label="Try it out" />
  } else if (step === 1) {
    title = 'Set this one to 1 minute'
    body =
      minutes > 1
        ? 'Press − until it says 1. This is a practice reminder, so change it freely.'
        : 'That’s all it takes. Every reminder can have its own time.'
    middle = (
      <TimeRow icon={DEFAULT_ICON} name="Practice" minutes={minutes} onStep={(d) => act(d < 0 ? 'fewer' : 'more')} />
    )
    action = <Primary label="Start" disabled={minutes > 1} />
  } else if (step === 2) {
    if (!running) {
      title = 'Paused'
      body = 'The time waits for you. Press play to carry on.'
    } else if (tried) {
      title = 'You’ve got it'
      body = 'Carry on with your work. Otium will tell you when it’s time. If macOS asks about notifications, choose Allow.'
    } else {
      title = 'It’s counting down'
      body = 'Try pausing it with the button on the right.'
    }
    middle = timer && (
      <div className="list">
        <ListRow
          timer={timer}
          index={0}
          onAction={(a) => act(a === 'start' ? 'play' : a === 'pause' ? 'pause' : 'reset')}
        />
      </div>
    )
    action = (
      <button type="button" className="text-button tour-now" onClick={() => act('fire')}>
        Show me now
      </button>
    )
  } else if (step === 3) {
    title = snoozed ? 'Snoozed' : 'That’s your nudge'
    body = snoozed
      ? 'A real reminder would come back in 5 minutes. We’ll skip the wait here.'
      : 'Real reminders look and sound like this. Not a good moment? Snooze brings it back in 5 minutes.'
    middle = timer && (
      <div className="list">
        <ListRow timer={timer} index={0} onAction={(a) => a === 'snooze' && act('snooze')} />
      </div>
    )
    action = <Primary label="Next" />
  } else {
    title = 'Now make it yours'
    body = ''
    middle = (
      <>
        <MakeItYours />
        <OpenAtLogin />
      </>
    )
    action = <Primary label="Next" />
  }

  // Why: each step replaces the button you just pressed. Moving to the title keeps keyboard
  // users in place and lets VoiceOver read the new step.
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => titleRef.current?.focus(), [step])

  return (
    <section className={`tour tour-${step}`} aria-label="How to use Otium">
      <h2 className="tour-title" ref={titleRef} tabIndex={-1}>
        {title}
      </h2>
      {body && (
        <p className="tour-body" role="status">
          {body}
        </p>
      )}
      {middle}
      <div className="tour-foot">
        <TourDots step={step ?? 0} />
        <span className="tour-actions">
          {step !== 0 && (
            <button type="button" className="button" onClick={() => act('back')}>
              Back
            </button>
          )}
          {action}
        </span>
      </div>
    </section>
  )
}

export function TourDots({ step }: { step: number }) {
  return (
    <span className="tour-dots" role="img" aria-label={`Step ${step + 1} of ${TOUR_LAST_STEP + 1}`}>
      {Array.from({ length: TOUR_LAST_STEP + 1 }, (_, i) => (
        <i key={i} className={i === step ? 'is-on' : ''} />
      ))}
    </span>
  )
}

function Primary({ label, disabled = false }: { label: string; disabled?: boolean }) {
  return (
    <button type="button" className="button primary" disabled={disabled} onClick={() => act('next')}>
      {label}
    </button>
  )
}

/** One reminder with − / + for its time. */
function TimeRow({
  icon,
  name,
  minutes,
  onStep
}: {
  icon: IconId
  name: string
  minutes: number
  onStep: (delta: number) => void
}) {
  return (
    <div className="list tour-time">
      <span className="tour-time-icon">
        <ReminderIcon icon={icon} size={14} />
      </span>
      <span className="tour-time-name">{name}</span>
      <span className="stepper" role="group" aria-label={`${name} interval`}>
        <button type="button" onClick={() => onStep(-1)} disabled={minutes <= MIN_MINUTES} aria-label="Fewer minutes">
          −
        </button>
        <span className="tour-time-value" aria-live="polite">
          {minutes} <span className="stepper-unit">min</span>
        </span>
        <button type="button" onClick={() => onStep(1)} disabled={minutes >= MAX_MINUTES} aria-label="More minutes">
          +
        </button>
      </span>
    </div>
  )
}

// Why: the practice ends with one real choice, so people leave with Otium already set up for
// them. If they replay this with Stand up switched off, it isn't brought back uninvited.
function MakeItYours() {
  const [reminders, setReminders] = useState<Reminder[] | null>(null)
  useEffect(() => {
    window.otium.getReminders().then(setReminders)
  }, [])
  if (!reminders) return null

  const stand = reminders.find((r) => r.id === 'stand' && r.enabled)
  if (!stand) {
    const off = reminders.some((r) => r.id === 'stand')
    return (
      <p className="tour-body">
        {off ? 'Stand up is off. You can switch it on' : 'Stand up was deleted. You can restore it'} in Edit reminders.
      </p>
    )
  }
  const change = (delta: number) => {
    const next = reminders.map((r) => (r.id === 'stand' ? { ...r, minutes: stepMinutes(r.minutes, delta) } : r))
    setReminders(next)
    window.otium.setReminders(next)
  }

  return (
    <>
      <p className="tour-body">How often should Otium nudge you to stand up?</p>
      <TimeRow icon={stand.icon} name={stand.label} minutes={stand.minutes} onStep={change} />
    </>
  )
}

// Why: a reminder app is only useful if it's running, but starting with the Mac is your call.
// So it's a switch you turn on, not something that just happens.
function OpenAtLogin() {
  const [on, setOn] = useState<boolean | null>(null)
  useEffect(() => {
    window.otium.getOpenAtLogin().then(setOn)
  }, [])
  if (on === null) return null

  return (
    <div className="list tour-login">
      <label className="set-row">
        <span className="set-text">
          Open when you log in
          <span className="set-hint">So your reminders are always on</span>
        </span>
        <input
          type="checkbox"
          role="switch"
          className="switch"
          aria-label="Open when you log in"
          checked={on}
          onChange={(e) => {
            setOn(e.target.checked)
            window.otium.setOpenAtLogin(e.target.checked)
          }}
        />
      </label>
    </div>
  )
}
