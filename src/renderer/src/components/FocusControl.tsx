import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown, Moon } from 'lucide-react'
import { FOCUS_CHOICES, type FocusState } from '@shared/types'
import { formatFocusLeft, untilTomorrow } from '../lib/time'

// Why: a meeting starts now, so pausing everything has to be quick. A pill with set lengths won
// over three other designs because you pick the length up front and it ends by itself.
/**
 * The Focus pill in the header. Off: a small "Focus" button that opens a menu
 * (30 minutes, 1 hour, until tomorrow, until I end it). On: it shows the time left (or "On"),
 * and the strip under the header has the End focus button.
 */
export function FocusControl({ focus }: { focus: FocusState }) {
  const [open, setOpen] = useState(false)
  const [, tick] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Count the time left down every second while it's on.
  useEffect(() => {
    if (!focus.active || focus.endsAt === null) return
    const id = setInterval(() => tick((n) => n + 1), 1000)
    return () => clearInterval(id)
  }, [focus.active, focus.endsAt])

  useEffect(() => {
    if (focus.active) setOpen(false)
  }, [focus.active])

  // Clicking elsewhere closes the menu.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Keyboard users land on the first choice when the menu opens.
  useEffect(() => {
    if (open) wrapRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
  }, [open])

  // "Until tomorrow" depends on the time of day, so it is worked out each time the menu opens.
  const tomorrow = open ? untilTomorrow() : null

  // Why: while focus is on, the pill only shows the time left. Ending it is a full button in the
  // strip below, where it has room to say what will happen.
  if (focus.active) {
    const left = focus.endsAt === null ? null : Math.max(0, focus.endsAt - Date.now())
    return (
      <span
        className="focus-pill is-on"
        role="status"
        title={left === null ? 'Focus is on until you end it' : 'Focus is on'}
        aria-label={left === null ? 'Focus is on until you end it' : `Focus is on, ${formatFocusLeft(left)} left`}
      >
        <Moon size={12} strokeWidth={2} aria-hidden="true" />
        {left === null ? 'On' : formatFocusLeft(left)}
      </span>
    )
  }

  // Why: the menu is custom-drawn, so the keys people expect from a menu (arrows, Esc, Tab)
  // have to be added by hand.
  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')]
    const i = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      buttonRef.current?.focus()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      items[(i + 1) % items.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      items[(i - 1 + items.length) % items.length]?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className="focus-wrap" ref={wrapRef}>
      <button
        type="button"
        ref={buttonRef}
        className="focus-pill"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        title="Focus: pause every timer for a meeting or focus time"
      >
        <Moon size={12} strokeWidth={2} aria-hidden="true" />
        Focus
        <ChevronDown size={11} strokeWidth={2} aria-hidden="true" />
      </button>
      {open && (
        <div className="focus-menu" role="menu" aria-label="Pause every timer for" onKeyDown={onMenuKey}>
          {FOCUS_CHOICES.filter((c) => c.minutes !== null).map((c) => (
            <button
              key={c.label}
              type="button"
              role="menuitem"
              className="focus-item"
              onClick={() => {
                setOpen(false)
                window.otium.startFocus(c.minutes)
              }}
            >
              {c.label}
            </button>
          ))}
          {tomorrow && (
            <button
              type="button"
              role="menuitem"
              className="focus-item has-sub"
              onClick={() => {
                setOpen(false)
                window.otium.startFocus(untilTomorrow().minutes)
              }}
            >
              Until tomorrow
              <span className="focus-item-sub">
                {tomorrow.at.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
              </span>
            </button>
          )}
          {FOCUS_CHOICES.filter((c) => c.minutes === null).map((c) => (
            <button
              key={c.label}
              type="button"
              role="menuitem"
              className="focus-item"
              onClick={() => {
                setOpen(false)
                window.otium.startFocus(null)
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
