// Why: this is where Otium starts. It only connects the parts (clocks, menu bar icon,
// notifications, sounds, break screen, pet), so each feature can live in its own file and be
// changed without touching the others.
import { app } from 'electron'
import { DEFAULT_SOUND } from '@shared/types'
import { TimerEngine } from './timers'
import { createTray, setGlass } from './tray'
import { createNotifier, notifyFocusEnded, notifyPractice } from './notifier'
import { registerIpc } from './ipc'
import { getAppearance, getAwaySettings, getReminders, getTourSeen, saveTourSeen } from './store'
import { playSound } from './sounds'
import { applyOpenAtLogin } from './login'
import { setupBreakScreen } from './breakScreen'
import { setupPet } from './petWindow'
import { setupAway } from './away'
import { Tour } from './tour'

// Why: two copies would mean two menu bar icons and every reminder going off twice. Opening
// Otium again just shows the panel of the copy that's running.
// Only one copy of Otium at a time.
if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  // Keep a reference so the menu bar icon isn't cleaned up from memory.
  let tray: ReturnType<typeof createTray> | null = null

  app.whenReady().then(() => {
    app.dock?.hide() // menu bar only
    applyOpenAtLogin()

    // Why: the clocks are created first, because everything below listens to them.
    const engine = new TimerEngine()
    tray = createTray()
    const { panel, showPanel, setCalling, setStayOpen } = tray

    const notify = createNotifier({
      onSnooze: (id) => {
        if (engine.has(id)) engine.snooze(id)
      },
      onClick: showPanel
    })
    // Why: a sound as well as a notification, so you can tell which reminder went off without
    // looking at the screen.
    engine.on('fired', (timer) => {
      notify(timer)
      playSound(timer.sound)
    })
    // Why: only say something when focus ran out by itself. If you ended it, you already know.
    engine.on('focus', (_state, endedByTimer) => endedByTimer && notifyFocusEnded(showPanel))
    setupBreakScreen(engine)
    setupPet(engine)

    // Why: the tutorial's reminder behaves like a real one: same sound, a notification, and
    // Snooze. The panel opens again too, so the next step is there even if you closed it.
    const tour = new Tour()
    let clearPractice = () => {}
    tour.on('fired', () => {
      playSound(DEFAULT_SOUND)
      clearPractice = notifyPractice(() => tour.act('snooze'), showPanel)
      showPanel()
    })
    tour.on('change', ({ step }) => {
      setCalling(step === 0)
      if (step !== 0) setStayOpen(false)
      if (step !== 3) clearPractice()
    })
    tour.on('done', saveTourSeen)

    // Why: Glass is applied here, before the panel is first opened, so the saved look is there
    // from the start.
    registerIpc(engine, panel, setupAway(engine, getAwaySettings()), tour)
    setGlass(panel, getAppearance().glass)

    // Switched-on reminders start on their own (a break app you have to remember
    // to start isn't much help), unless set to wait for ▶.
    engine.setReminders(getReminders(), { atLaunch: true })
    engine.begin()

    // Why: a new install would otherwise look like nothing happened. The short wait lets the
    // panel load and macOS place the icon, so the panel opens in the right spot.
    if (!getTourSeen()) {
      tour.begin()
      setStayOpen(true)
      const open = () => setTimeout(showPanel, 400)
      if (panel.webContents.isLoading()) panel.webContents.once('did-finish-load', open)
      else open()
    }

    app.on('second-instance', showPanel)
    // Why: opening Otium again from Applications is the way in if the menu bar icon is hidden.
    app.on('activate', showPanel)
    app.on('before-quit', () => engine.stop())
  })

  // Closing the panel never quits the app; only "Quit Otium" does.
  app.on('window-all-closed', () => {})
}
