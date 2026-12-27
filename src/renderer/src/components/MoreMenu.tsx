import { forwardRef, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { CircleQuestionMark, Ellipsis, Info, Pencil, Settings } from 'lucide-react'
import { PowerIcon } from './Icons'

interface Props {
  onEdit: () => void
  onSettings: () => void
  onTour: () => void
  onAbout: () => void
}

// Why: the header had grown crowded with things of very different importance. Sorting by how
// often they're used keeps rare things one calm click away instead of on show all day.
/**
 * The "…" button in the header. It holds the things you use less often:
 * Edit reminders, Settings, How to use Otium, About and Quit. The button is forwarded so focus can
 * come back to it after you return from one of those screens.
 */
export const MoreMenu = forwardRef<HTMLButtonElement, Props>(function MoreMenu({ onEdit, onSettings, onTour, onAbout }, ref) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const localButton = useRef<HTMLButtonElement | null>(null)

  // Why: this menu needs the button (to return focus on Esc) and so does the panel (to return
  // focus from another screen), so it's shared with both.
  const setButton = (el: HTMLButtonElement | null) => {
    localButton.current = el
    if (typeof ref === 'function') ref(el)
    else if (ref) ref.current = el
  }

  // Clicking elsewhere closes the menu.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Keyboard users land on the first item when the menu opens.
  useEffect(() => {
    if (open) wrapRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
  }, [open])

  const choose = (action: () => void) => () => {
    setOpen(false)
    action()
  }

  // Why: the menu is custom-drawn, so the keys people expect from a menu (arrows, Esc, Tab)
  // have to be added by hand.
  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')]
    const i = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      localButton.current?.focus()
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
    <div className="more-wrap" ref={wrapRef}>
      <button
        type="button"
        ref={setButton}
        className="icon-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="More"
        title="More"
        onClick={() => setOpen((o) => !o)}
      >
        <Ellipsis size={16} strokeWidth={1.75} aria-hidden="true" />
      </button>
      {open && (
        <div className="more-menu" role="menu" aria-label="More" onKeyDown={onMenuKey}>
          <button type="button" role="menuitem" className="more-item" onClick={choose(onEdit)}>
            <Pencil size={14} strokeWidth={1.75} aria-hidden="true" />
            Edit reminders
          </button>
          <button type="button" role="menuitem" className="more-item" onClick={choose(onSettings)}>
            <Settings size={14} strokeWidth={1.75} aria-hidden="true" />
            Settings
          </button>
          <button type="button" role="menuitem" className="more-item" onClick={choose(onTour)}>
            <CircleQuestionMark size={14} strokeWidth={1.75} aria-hidden="true" />
            How to use Otium
          </button>
          <button type="button" role="menuitem" className="more-item" onClick={choose(onAbout)}>
            <Info size={14} strokeWidth={1.75} aria-hidden="true" />
            About Otium
          </button>
          <div className="more-sep" role="separator" />
          <button type="button" role="menuitem" className="more-item" onClick={choose(() => window.otium.quit())}>
            <PowerIcon />
            Quit Otium
          </button>
        </div>
      )}
    </div>
  )
})
