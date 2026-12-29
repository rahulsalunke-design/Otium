import { useEffect, useRef, useState } from 'react'
import {
  BUILT_IN_REMINDERS,
  COOLDOWN_CHOICES,
  DEFAULT_ICON,
  DEFAULT_SOUND,
  ICONS,
  MAX_LABEL_LENGTH,
  MAX_MINUTES,
  MAX_REMINDERS,
  MIN_MINUTES,
  SOUNDS,
  type Reminder,
  type SoundId
} from '@shared/types'
import { PlayIcon, PlusIcon } from './Icons'
import { ReminderIcon } from './ReminderIcon'
import { radioKeyDown } from '../lib/radioKeys'
import { stepMinutes } from '../lib/time'

// Why: while typing "45" the box is briefly empty or just "4". Keeping the raw text stops the
// field from correcting you mid-word.
/** A reminder while it's being edited: minutes stay as typed. */
interface Draft extends Omit<Reminder, 'minutes'> {
  minutes: string
}

/** Typing (a name or an interval) saves once you pause for this long. */
const TYPING_SAVE_MS = 600
/** How long Undo stays up. Hovering or focusing it holds it open. */
const UNDO_MS = 10_000
const toDraft = (r: Reminder): Draft => ({ ...r, minutes: String(r.minutes) })

// Why: the two things that can be wrong are checked in one place, so the row, the field and the
// message at the bottom always agree.
function badMinutes(d: Draft): boolean {
  const n = Number(d.minutes)
  return d.minutes.trim() === '' || !Number.isInteger(n) || n < MIN_MINUTES || n > MAX_MINUTES
}

function badName(d: Draft): boolean {
  return !d.builtIn && d.label.trim() === ''
}

// Why: there used to be Cancel and Done, and people lost changes by leaving without pressing
// Done. Now the switch means what it looks like, and Undo covers mistakes. Editing happens in
// the list itself, so the screen doesn't turn into one long form.
/**
 * Edit reminders: the main list in edit mode. One compact line per reminder;
 * clicking a line opens its details in place. Every change applies straight
 * away (like macOS System Settings); switching off and deleting offer Undo.
 */
export function ReminderEditor() {
  const [drafts, setDrafts] = useState<Draft[] | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  /** Where keyboard focus goes after the next render (a new name field, a row, Add). */
  const [focusTarget, setFocusTarget] = useState<{ id: string; part: 'name' | 'row' } | 'add' | null>(null)
  const [undo, setUndo] = useState<{ message: string; before: Draft[]; id: string } | null>(null)
  const nameRefs = useRef(new Map<string, HTMLInputElement>())
  const rowRefs = useRef(new Map<string, HTMLButtonElement>())
  const addRef = useRef<HTMLButtonElement>(null)
  /** Hovering or focusing the Undo toast holds it open. */
  const undoHeld = useRef({ hover: false, focus: false })
  /** The last version the engine accepted, by id (fallback for half-typed rows). */
  const saved = useRef(new Map<string, Reminder>())
  const latest = useRef<Draft[] | null>(null)
  const undoRef = useRef<() => void>(() => {})
  const typingTimer = useRef<number | undefined>(undefined)
  const undoTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    window.otium.getReminders().then((list) => {
      saved.current = new Map(list.map((r) => [r.id, r]))
      latest.current = list.map(toDraft)
      setDrafts(latest.current)
    })
  }, [])

  // Move focus where it belongs after a change: the name field of a reminder
  // that was just added, or a neighbouring row after one is deleted (so keyboard
  // and VoiceOver users aren't dropped back at the top of the panel).
  useEffect(() => {
    if (!focusTarget) return
    if (focusTarget === 'add') addRef.current?.focus()
    else if (focusTarget.part === 'name') nameRefs.current.get(focusTarget.id)?.focus()
    else rowRefs.current.get(focusTarget.id)?.focus()
    setFocusTarget(null)
  }, [focusTarget])

  // ⌘Z undoes the last switch-off or delete while Undo is showing. Inside a
  // text field, ⌘Z keeps its usual meaning (undo typing).
  useEffect(() => {
    if (!undo) return
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.key.toLowerCase() !== 'z') return
      const el = document.activeElement
      if (el instanceof HTMLInputElement && (el.type === 'text' || el.type === 'number')) return
      e.preventDefault()
      undoRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [undo])

  // Leaving the screen mid-typing still saves what's valid.
  useEffect(
    () => () => {
      if (typingTimer.current !== undefined && latest.current) save(latest.current)
      window.clearTimeout(undoTimer.current)
    },
    []
  )

  /**
   * Saves the list. A row that isn't valid yet (a new reminder with no name,
   * an interval mid-typing) keeps its last saved values, or is left out if it
   * was never saved, so everything else still applies.
   */
  async function save(list: Draft[]) {
    window.clearTimeout(typingTimer.current)
    typingTimer.current = undefined
    const payload: Reminder[] = []
    for (const d of list) {
      if (!badName(d) && !badMinutes(d)) {
        payload.push({ ...d, label: d.label.trim(), minutes: Number(d.minutes) })
      } else {
        const prev = saved.current.get(d.id)
        if (prev) payload.push({ ...prev, enabled: d.enabled })
      }
    }
    const result = await window.otium.setReminders(payload)
    saved.current = new Map(result.map((r) => [r.id, r]))
  }

  if (!drafts) return null

  /** Applies a change: saves now, or after a short pause while typing. */
  const apply = (next: Draft[], when: 'now' | 'typing' = 'now') => {
    latest.current = next
    setDrafts(next)
    if (when === 'now') save(next)
    else {
      window.clearTimeout(typingTimer.current)
      typingTimer.current = window.setTimeout(() => save(next), TYPING_SAVE_MS)
    }
  }

  const update = (id: string, patch: Partial<Draft>, when: 'now' | 'typing' = 'now') =>
    apply(
      drafts.map((d) => (d.id === id ? { ...d, ...patch } : d)),
      when
    )

  // Why: Undo should go away by itself, but never while you're reaching for it.
  const startUndoTimer = () => {
    window.clearTimeout(undoTimer.current)
    undoTimer.current = window.setTimeout(() => setUndo(null), UNDO_MS)
  }

  const holdUndo = (part: 'hover' | 'focus', held: boolean) => {
    undoHeld.current[part] = held
    if (undoHeld.current.hover || undoHeld.current.focus) window.clearTimeout(undoTimer.current)
    else startUndoTimer()
  }

  const offerUndo = (message: string, before: Draft[], id: string) => {
    setUndo({ message, before, id })
    undoHeld.current = { hover: false, focus: false }
    startUndoTimer()
  }

  const undoLast = () => {
    if (!undo) return
    window.clearTimeout(undoTimer.current)
    apply(undo.before)
    setUndo(null)
    // The Undo button disappears, so put focus on the reminder that came back.
    setFocusTarget({ id: undo.id, part: 'row' })
  }
  undoRef.current = undoLast

  const toggle = (d: Draft, on: boolean) => {
    const before = drafts
    update(d.id, { enabled: on })
    offerUndo(`${d.label.trim() || 'New reminder'} turned ${on ? 'on' : 'off'}`, before, d.id)
  }

  const step = (d: Draft, delta: number) => {
    const n = Number(d.minutes)
    const base = Number.isFinite(n) ? n : 30
    update(d.id, { minutes: String(stepMinutes(base, delta)) })
  }

  // Why: a new reminder opens straight away with the cursor in its name, because the name is
  // the only thing it still needs.
  const add = () => {
    const id = crypto.randomUUID()
    apply([
      ...drafts,
      {
        id,
        label: '',
        minutes: '30',
        enabled: true,
        builtIn: false,
        sound: DEFAULT_SOUND,
        icon: DEFAULT_ICON,
        autoStart: true, // ticked by default, like the built-in reminders
        cooldown: 0,
        fullScreen: false
      }
    ])
    setOpenId(id)
    setFocusTarget({ id, part: 'name' })
  }

  const remove = (d: Draft) => {
    const before = drafts
    const at = drafts.findIndex((x) => x.id === d.id)
    const rest = drafts.filter((x) => x.id !== d.id)
    apply(rest)
    setOpenId(null)
    // Focus the reminder that moves into its place (or the one above, or Add).
    const neighbour = rest[at] ?? rest[at - 1]
    setFocusTarget(neighbour ? { id: neighbour.id, part: 'row' } : 'add')
    if (d.label.trim()) offerUndo(`${d.label.trim()} deleted`, before, d.id)
  }

  // Why: deleting a built-in shouldn't be a one-way door once Undo has gone.
  const deleted = BUILT_IN_REMINDERS.filter((b) => !drafts.some((d) => d.id === b.id))
  const restore = () => {
    const back = deleted.slice(0, MAX_REMINDERS - drafts.length).map(toDraft)
    // Built-ins go first, in their usual order, then your own.
    const builtIns = BUILT_IN_REMINDERS.flatMap((b) => [...drafts, ...back].find((d) => d.id === b.id) ?? [])
    apply([...builtIns, ...drafts.filter((d) => !d.builtIn)])
    setFocusTarget(back[0] ? { id: back[0].id, part: 'row' } : 'add')
  }

  const chooseSound = (id: string, sound: SoundId) => {
    update(id, { sound })
    window.otium.previewSound(sound) // hear it as you pick it
  }

  const missingName = drafts.some(badName)
  const wrongMinutes = drafts.some(badMinutes)

  const atLimit = drafts.length >= MAX_REMINDERS

  // Why: one line per reminder and one open at a time, so the list stays short however many
  // settings a reminder has.
  const row = (d: Draft) => {
    const open = openId === d.id
    const name = d.label.trim() || 'New reminder'
    const invalid = badName(d) || badMinutes(d)
    return (
      <div key={d.id} className={`erow ${d.enabled ? '' : 'is-off'} ${open ? 'is-open' : ''} ${invalid ? 'is-invalid' : ''}`}>
        <div className="erow-line">
          <input
            type="checkbox"
            role="switch"
            className="switch"
            checked={d.enabled}
            onChange={(e) => toggle(d, e.target.checked)}
            aria-label={`${name} on or off`}
          />
          <button
            type="button"
            className="erow-toggle"
            ref={(el) => {
              if (el) rowRefs.current.set(d.id, el)
              else rowRefs.current.delete(d.id)
            }}
            onClick={() => setOpenId(open ? null : d.id)}
            aria-expanded={open}
            aria-label={`${open ? 'Close' : 'Edit'} ${name}`}
          >
            <span className="erow-icon">
              <ReminderIcon icon={d.icon} size={15} />
            </span>
            <span className={`erow-name ${d.label.trim() ? '' : 'is-placeholder'}`}>{name}</span>
            <span className={`erow-min ${badMinutes(d) ? 'is-bad' : ''}`}>{d.minutes || '–'} min</span>
            <span className="erow-chev" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 3.5 4.5 4.5L6 12.5" />
              </svg>
            </span>
          </button>
        </div>

        {open && (
          <div className="erow-details">
            {!d.builtIn && (
              <label className="ed-line">
                <span>Name</span>
                <input
                  ref={(el) => {
                    if (el) nameRefs.current.set(d.id, el)
                    else nameRefs.current.delete(d.id)
                  }}
                  type="text"
                  className={`name-input ${badName(d) ? 'is-invalid' : ''}`}
                  value={d.label}
                  maxLength={MAX_LABEL_LENGTH}
                  placeholder="e.g. Stretch"
                  onChange={(e) => update(d.id, { label: e.target.value }, 'typing')}
                  aria-invalid={badName(d)}
                />
              </label>
            )}

            <div className="ed-line">
              <span>Repeat every</span>
              <span className={`stepper ${badMinutes(d) ? 'is-invalid' : ''}`}>
                <button type="button" onClick={() => step(d, -1)} aria-label="Fewer minutes">
                  −
                </button>
                <input
                  type="number"
                  inputMode="numeric"
                  min={MIN_MINUTES}
                  max={MAX_MINUTES}
                  value={d.minutes}
                  onChange={(e) => update(d.id, { minutes: e.target.value }, 'typing')}
                  aria-label={`${name} interval in minutes`}
                  aria-invalid={badMinutes(d)}
                />
                <span className="stepper-unit">min</span>
                <button type="button" onClick={() => step(d, 1)} aria-label="More minutes">
                  +
                </button>
              </span>
            </div>

            <div className="ed-line">
              <span id={`cooldown-${d.id}`}>Cooldown</span>
              <select
                className="sound-select"
                value={d.cooldown}
                onChange={(e) => {
                  const cooldown = Number(e.target.value)
                  // The full-screen break lasts as long as the cooldown, so it needs one.
                  update(d.id, cooldown === 0 ? { cooldown, fullScreen: false } : { cooldown })
                }}
                aria-labelledby={`cooldown-${d.id}`}
                aria-describedby={`cooldown-hint-${d.id}`}
              >
                {COOLDOWN_CHOICES.map((m) => (
                  <option key={m} value={m}>
                    {m === 0 ? 'Off' : `${m} min`}
                  </option>
                ))}
              </select>
            </div>
            <p className="ed-hint" id={`cooldown-hint-${d.id}`}>
              {d.cooldown === 0
                ? 'Counts down again as soon as it goes off.'
                : `After it goes off, waits ${d.cooldown} min for your break, then counts down again.`}
            </p>

            <label className="ed-check">
              <input
                type="checkbox"
                className="check"
                checked={d.fullScreen}
                onChange={(e) =>
                  // Turning it on with no cooldown gives the break a minute to last.
                  update(
                    d.id,
                    e.target.checked && d.cooldown === 0
                      ? { fullScreen: true, cooldown: 1 }
                      : { fullScreen: e.target.checked }
                  )
                }
              />
              <span className="ed-check-text">
                <span>Full-screen break</span>
                <span className="ed-check-hint">
                  {d.cooldown === 0
                    ? 'Covers the screen in soft grey for a short break (sets the cooldown to 1 min). Press Esc to close it.'
                    : `Covers the screen in soft grey for the ${d.cooldown} min break, with the time left. Press Esc to close it.`}
                </span>
              </span>
            </label>

            <div className="ed-line">
              <span>Sound</span>
              <span className="ed-sound">
                <select
                  className="sound-select"
                  value={d.sound}
                  onChange={(e) => chooseSound(d.id, e.target.value as SoundId)}
                  aria-label={`${name} sound`}
                >
                  {SOUNDS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="icon-button small play"
                  onClick={() => window.otium.previewSound(d.sound)}
                  disabled={d.sound === 'none'}
                  aria-label={`Play ${name} sound`}
                  title="Play"
                >
                  <PlayIcon />
                </button>
              </span>
            </div>

            <label className="ed-check">
              <input
                type="checkbox"
                className="check"
                checked={d.autoStart}
                onChange={(e) => update(d.id, { autoStart: e.target.checked })}
              />
              <span className="ed-check-text">
                <span>Start when Otium opens</span>
                <span className="ed-check-hint">
                  Untick to start this one yourself with ▶.
                </span>
              </span>
            </label>

            <div className="ed-sub">Icon</div>
            <div className="icon-grid" role="radiogroup" aria-label={`Icon for ${name}`} onKeyDown={radioKeyDown}>
              {ICONS.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  role="radio"
                  aria-checked={d.icon === i.id}
                  tabIndex={d.icon === i.id ? 0 : -1}
                  className={`icon-choice ${d.icon === i.id ? 'is-selected' : ''}`}
                  onClick={() => update(d.id, { icon: i.id })}
                  aria-label={i.label}
                  title={i.label}
                >
                  <ReminderIcon icon={i.id} />
                </button>
              ))}
            </div>

            <button type="button" className="ed-delete" onClick={() => remove(d)}>
              Delete reminder
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="editor">
      {/* Always in the page, so VoiceOver reliably reads out each new message. */}
      <div className="sr-only" role="status" aria-live="polite">
        {undo ? `${undo.message}. Press Command Z to undo.` : ''}
      </div>
      <div className="elist">
        {drafts.map(row)}
        <button type="button" className="add-button" ref={addRef} onClick={add} disabled={atLimit}>
          <PlusIcon />
          {atLimit ? `Up to ${MAX_REMINDERS} reminders` : 'Add reminder'}
        </button>
        {deleted.length > 0 && !atLimit && (
          <button type="button" className="text-button restore-defaults" onClick={restore}>
            Restore default reminders
          </button>
        )}
      </div>
      <p className={`hint ${missingName || wrongMinutes ? 'is-error' : ''}`}>
        {missingName
          ? 'Give the new reminder a name to save it.'
          : wrongMinutes
            ? `Use whole minutes between ${MIN_MINUTES} and ${MAX_MINUTES}; until then the last valid interval is kept.`
            : 'Changes apply straight away. Changing an interval restarts that reminder.'}
      </p>

      {undo && (
        <div
          className="undo-toast"
          onMouseEnter={() => holdUndo('hover', true)}
          onMouseLeave={() => holdUndo('hover', false)}
          onFocus={() => holdUndo('focus', true)}
          onBlur={() => holdUndo('focus', false)}
        >
          <span>{undo.message}</span>
          <button type="button" onClick={undoLast} title="Undo (⌘Z)">
            Undo
          </button>
        </div>
      )}
    </div>
  )
}
