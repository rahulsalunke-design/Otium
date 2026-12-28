import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { DEFAULT_APPEARANCE, TOUR_FOCUS_STEP, TOUR_YOURS_STEP, themeForTime, type Appearance, type PanelView } from '@shared/types'
import { useTimers } from './hooks/useTimers'
import { ListView } from './components/ListView'
import { GlanceView } from './components/GlanceView'
import { ReminderEditor } from './components/ReminderEditor'
import { AppearanceSection } from './components/AppearanceSection'
import { FocusControl } from './components/FocusControl'
import { MoreMenu } from './components/MoreMenu'
import { AboutSection } from './components/AboutSection'
import { SettingsSection } from './components/SettingsSection'
import { TourSection } from './components/TourSection'
import { TourSpotlight } from './components/TourSpotlight'
import { useFocus } from './hooks/useFocus'
import { useAway } from './hooks/useAway'
import { useTour } from './hooks/useTour'
import { BackIcon, PowerIcon } from './components/Icons'
import { radioKeyDown } from './lib/radioKeys'

/** timers: the main panel · edit: Edit reminders · settings: away and the way into Appearance ·
 * appearance: the look · about: version and maker. */
type View = 'timers' | 'edit' | 'settings' | 'appearance' | 'about'

// Why: you choose List or Glance once and expect it to stay that way next time.
const VIEW_KEY = 'otium.panelView'

/** The last chosen view (List or Glance). A per-Mac convenience, so storage failures are fine. */
function loadPanelView(): PanelView {
  try {
    return localStorage.getItem(VIEW_KEY) === 'glance' ? 'glance' : 'list'
  } catch {
    return 'list'
  }
}

function savePanelView(view: PanelView): void {
  try {
    localStorage.setItem(VIEW_KEY, view)
  } catch {
    // ignore: the view just won't be remembered
  }
}

// Why: the look is set in one place at the very top of the page, so a theme can restyle
// everything without any component knowing about it.
/** Puts the appearance on <html> so the theme and Glass styles apply. */
function applyAppearance(a: Appearance, now: Date): void {
  const root = document.documentElement
  root.dataset.theme = a.theme === 'follow-day' ? themeForTime(now) : a.theme
  if (a.glass) root.dataset.glass = ''
  else delete root.dataset.glass
}

// Why: this is the panel's frame. It decides which screen is showing and handles what they
// share (header, theme, window height, focus), so each screen only has to care about its own
// content.
export function App() {
  const timers = useTimers()
  const focus = useFocus()
  const away = useAway()
  const tour = useTour()
  const [view, setView] = useState<View>('timers')
  const [panelView, setPanelView] = useState<PanelView>(loadPanelView)
  const [appearance, setAppearance] = useState<Appearance>(DEFAULT_APPEARANCE)
  const [minute, setMinute] = useState(() => Math.floor(Date.now() / 60_000))
  const headerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const moreRef = useRef<HTMLButtonElement>(null)
  const firstRender = useRef(true)
  /** Set briefly after switching List ↔ Glance, so the window glides to its new height. */
  const glideResize = useRef(false)
  const glideTimer = useRef<number | undefined>(undefined)
  /** Counts List ↔ Glance switches; the new view animates in after the first. */
  const [switches, setSwitches] = useState(0)
  /**
   * How the last screen change went, for its slide: forward (into Edit
   * reminders, Appearance or About) or back to the timers. null until the first change,
   * so nothing animates when the panel first appears.
   */
  const [screenMove, setScreenMove] = useState<'forward' | 'back' | null>(null)
  /** Which change happened last, so returning to the timers slides without also replaying the List/Glance stagger. */
  const lastChange = useRef<'view' | 'screen'>('view')

  useEffect(() => {
    window.otium.getAppearance().then(setAppearance)
  }, [])

  // "Follow the day" re-checks the time every minute.
  useEffect(() => {
    const id = setInterval(() => setMinute(Math.floor(Date.now() / 60_000)), 15_000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    applyAppearance(appearance, new Date())
  }, [appearance, minute])

  // Why: a look is something you judge by seeing it, so there's no Save button between choosing
  // and seeing.
  // Appearance changes apply and save straight away.
  const changeAppearance = (a: Appearance) => {
    setAppearance(a)
    window.otium.setAppearance(a)
  }

  // Fit the window to whatever is showing. Measures the full content height
  // (not the visible part), so the window can grow back after it was capped
  // and started scrolling.
  useLayoutEffect(() => {
    const parts = [headerRef.current, contentRef.current]
    if (parts.some((el) => !el)) return
    const report = () =>
      window.otium.resizePanel(
        parts.reduce((sum, el) => sum + (el?.offsetHeight ?? 0), 0),
        glideResize.current
      )
    const observer = new ResizeObserver(report)
    parts.forEach((el) => observer.observe(el!))
    return () => observer.disconnect()
  }, [])

  // When the panel closes, let go of focus. Otherwise macOS hands focus back to
  // the last clicked button on reopen and it shows a keyboard focus ring.
  useEffect(() => {
    const dropFocus = () => (document.activeElement as HTMLElement | null)?.blur()
    window.addEventListener('blur', dropFocus)
    return () => window.removeEventListener('blur', dropFocus)
  }, [])

  // Switching screens replaces the buttons, so move focus on purpose: to Back
  // when a screen opens, and to the … button on the way back.
  // (Otherwise keyboard and VoiceOver users land at the top of the page.)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (view !== 'timers') backRef.current?.focus()
    else moreRef.current?.focus()
  }, [view])

  // Why: the tutorial takes the place of the timers. On its last step the header is already the
  // real one, so its menus can be tried (and Back returns to the tutorial).
  const tourStep = view === 'timers' ? (tour?.step ?? null) : null
  const touring = tourStep !== null
  // The last steps point at the real header buttons, with the timers behind.
  const spotlight = tourStep !== null && tourStep >= TOUR_FOCUS_STEP

  // When the tutorial ends, its button is gone, so focus goes to the … button, where the
  // tutorial can be found again.
  const wasTouring = useRef(false)
  useEffect(() => {
    if (wasTouring.current && tour?.step === null) moreRef.current?.focus()
    wasTouring.current = tour?.step != null
  }, [tour?.step])

  /** Lets the window glide to its new height for the next half second. */
  const glideNextResize = () => {
    glideResize.current = true
    window.clearTimeout(glideTimer.current)
    glideTimer.current = window.setTimeout(() => (glideResize.current = false), 500)
  }

  /** Changes screen with a short slide: in from the right going forward, from the left going back. */
  const goTo = (next: View, move: 'forward' | 'back' = next === 'timers' ? 'back' : 'forward') => {
    if (next === view) return
    lastChange.current = 'screen'
    setScreenMove(move)
    glideNextResize()
    setView(next)
  }

  // Appearance is opened from Settings, so Back returns there first.
  const goBack = () => {
    goTo(view === 'appearance' ? 'settings' : 'timers', 'back')
  }

  const choosePanelView = (next: PanelView) => {
    if (next === panelView) return
    lastChange.current = 'view'
    glideNextResize()
    setSwitches((n) => n + 1)
    setPanelView(next)
    savePanelView(next)
  }

  // Why: kept in the header because it's used often, unlike the things in the … menu.
  const viewToggle = (
    <div className="view-toggle" data-view={panelView} role="radiogroup" aria-label="View" onKeyDown={radioKeyDown}>
      <button
        type="button"
        role="radio"
        aria-checked={panelView === 'list'}
        tabIndex={panelView === 'list' ? 0 : -1}
        className={panelView === 'list' ? 'is-selected' : ''}
        onClick={() => choosePanelView('list')}
        aria-label="List view"
        title="List: full details"
      >
        <List size={14} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={panelView === 'glance'}
        tabIndex={panelView === 'glance' ? 0 : -1}
        className={panelView === 'glance' ? 'is-selected' : ''}
        onClick={() => choosePanelView('glance')}
        aria-label="Glance view"
        title="Glance: icons and rings"
      >
        <LayoutGrid size={14} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  )

  const quitButton = (
    <button
      type="button"
      className="icon-button"
      onClick={() => window.otium.quit()}
      aria-label="Quit Otium"
      title="Quit Otium"
    >
      <PowerIcon />
    </button>
  )

  // Edit reminders, Settings, Appearance and About share a simple header: Back, title, Quit.
  // Nothing needs confirming on the way out.
  const backHeader = (title: string) => (
    <>
      <button
        type="button"
        className="icon-button"
        ref={backRef}
        onClick={goBack}
        aria-label={view === 'appearance' ? 'Back to Settings' : 'Back to timers'}
        title="Back"
      >
        <BackIcon />
      </button>
      <h1 className="header-title">{title}</h1>
      {quitButton}
    </>
  )

  // Why: the header used to hold everything and got crowded. The main screen now keeps only
  // what's used often; the other screens just need a way back.
  let header
  if (view === 'edit') {
    header = backHeader('Edit reminders')
  } else if (view === 'settings') {
    header = backHeader('Settings')
  } else if (view === 'appearance') {
    header = backHeader('Appearance')
  } else if (view === 'about') {
    header = backHeader('About')
  } else if (touring && tourStep < TOUR_YOURS_STEP) {
    header = (
      <>
        <h1 className="wordmark">Otium</h1>
        <button type="button" className="text-button muted tour-skip" onClick={() => window.otium.tourAct('skip')}>
          Skip
        </button>
      </>
    )
  } else {
    header = (
      <>
        <h1 className="wordmark">Otium</h1>
        <div className="header-actions">
          <FocusControl focus={focus} />
          {viewToggle}
          <MoreMenu
            ref={moreRef}
            onEdit={() => goTo('edit')}
            onSettings={() => goTo('settings')}
            onTour={() => window.otium.tourAct('begin')}
            onAbout={() => goTo('about')}
          />
        </div>
      </>
    )
  }

  return (
    <div className="panel">
      <header className={`header ${screenMove ? `is-moving-${screenMove}` : ''}`} ref={headerRef} inert={spotlight}>
        {header}
      </header>

      <main className="scroll" inert={spotlight}>
        <div className="content" ref={contentRef}>
          {/* Keyed by screen, so each change mounts the new screen and its slide plays. */}
          <div key={touring ? 'tour' : view} className={`screen ${screenMove ? `is-moving-${screenMove}` : ''}`}>
            {view === 'timers' && !touring && focus.active && (
              <div className="focus-strip" role="status">
                <span>Timers are paused. They start fresh when focus ends.</span>
                <button type="button" className="button primary" onClick={() => window.otium.endFocus()}>
                  End focus
                </button>
              </div>
            )}
            {/* Focus already explains why timers are paused, so the away strip stays out of its way. */}
            {view === 'timers' && !touring && !focus.active && away.waiting && (
              <div className="focus-strip" role="status">
                <span>Paused while you're away.</span>
              </div>
            )}
            {view === 'timers' && !touring && !away.waiting && away.note !== 'none' && (
              <div className="focus-strip away-note" role="status">
                <span>
                  {away.note === 'fresh'
                    ? 'Welcome back. Your timers start fresh.'
                    : 'Welcome back. Your timers waited for you.'}
                </span>
                <div className="away-actions">
                  <button type="button" className="button" onClick={() => window.otium.answerAwayNote(false)}>
                    Turn off
                  </button>
                  <button type="button" className="button primary" onClick={() => window.otium.answerAwayNote(true)}>
                    Keep on
                  </button>
                </div>
              </div>
            )}
            {view === 'edit' ? (
              <ReminderEditor />
            ) : view === 'settings' ? (
              <SettingsSection onAppearance={() => goTo('appearance')} />
            ) : view === 'about' ? (
              <AboutSection />
            ) : view === 'appearance' ? (
              <div className="appearance-card">
                <AppearanceSection value={appearance} onChange={changeAppearance} />
                <p className="hint">Changes apply straight away.</p>
              </div>
            ) : tour === null ? null : touring && !spotlight ? (
              <TourSection tour={tour} />
            ) : timers === null ? null : timers.length === 0 ? (
              <div className="empty">
                <p className="empty-title">All reminders are off</p>
                <p className="empty-body">Switch some on, or add your own.</p>
                <button type="button" className="button" onClick={() => goTo('edit')}>
                  Edit reminders
                </button>
              </div>
            ) : (
              // Keyed by view, so switching mounts the new one and its entrance animation plays.
              <div
                key={panelView}
                className={`view-swap ${switches > 0 && lastChange.current === 'view' ? 'is-entering' : ''}`}
              >
                {panelView === 'glance' ? (
                  <GlanceView timers={timers} onAction={(id, action) => window.otium.timerAction(id, action)} />
                ) : (
                  <ListView timers={timers} onAction={(id, action) => window.otium.timerAction(id, action)} />
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      {spotlight && <TourSpotlight step={tourStep!} />}
    </div>
  )
}
