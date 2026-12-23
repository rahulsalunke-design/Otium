import { BrowserWindow, app, ipcMain } from 'electron'
import { IPC, MAX_FOCUS_MINUTES, SOUND_IDS, type SoundId, type TimerAction } from '@shared/types'
import type { TimerEngine } from './timers'
import { getAppearance, getReminders, saveAppearance, saveReminders } from './store'
import { setGlass } from './tray'
import { playSound } from './sounds'

// Why: the panel can only ask for these four things. Anything else is ignored.
const ACTIONS: TimerAction[] = ['start', 'pause', 'reset', 'snooze']
// Why: a long list of reminders should scroll inside the panel, not run off the bottom of a
// small screen.
const MAX_PANEL_HEIGHT = 640

// Why: the panel is a web page, so it isn't allowed to touch the timers or saved settings
// itself. It asks here, and bad values are dropped before they can break a countdown or the
// settings file.
/** Answers requests from the panel. Everything arriving here is checked first. */
export function registerIpc(engine: TimerEngine, panel: BrowserWindow): void {
  ipcMain.handle(IPC.getTimers, () => engine.snapshot())

  ipcMain.handle(IPC.timerAction, (_e, id: unknown, action: unknown) => {
    if (typeof id !== 'string' || !engine.has(id) || !ACTIONS.includes(action as TimerAction)) return
    engine[action as TimerAction](id)
  })

  ipcMain.handle(IPC.focusGet, () => engine.focusState())
  ipcMain.handle(IPC.focusStart, (_e, minutes: unknown) => {
    if (minutes === null) return engine.startFocus(null)
    const m = Number(minutes)
    if (typeof minutes === 'number' && Number.isFinite(m) && m >= 1 && m <= MAX_FOCUS_MINUTES) engine.startFocus(m)
  })
  ipcMain.handle(IPC.focusEnd, () => engine.endFocus())

  ipcMain.handle(IPC.getReminders, () => getReminders())

  // Why: editing has no Done button, so every change is saved and handed to the running clocks
  // in one step. The cleaned list goes back to the panel so both sides agree.
  ipcMain.handle(IPC.setReminders, (_e, input: unknown) => {
    const reminders = saveReminders(input)
    engine.setReminders(reminders)
    return reminders
  })

  ipcMain.handle(IPC.getAppearance, () => getAppearance())

  ipcMain.handle(IPC.setAppearance, (_e, input: unknown) => {
    const appearance = saveAppearance(input)
    setGlass(panel, appearance.glass)
    return appearance
  })

  // Why: you hear a sound as you pick it, before you live with it all day.
  ipcMain.on(IPC.previewSound, (_e, sound: unknown) => {
    if (SOUND_IDS.includes(sound as SoundId)) playSound(sound as SoundId)
  })

  // Why: the panel is only as tall as what it shows, so it stays small with a few reminders and
  // grows as you add more.
  ipcMain.on(IPC.resizePanel, (_e, height: unknown, animate: unknown) => {
    const h = Math.round(Number(height))
    if (!Number.isFinite(h) || h < 100) return
    const [width] = panel.getContentSize()
    // macOS glides the window to its new height when asked (List ↔ Glance);
    // other changes (opening a row, typing) resize straight away.
    panel.setContentSize(width, Math.min(h, MAX_PANEL_HEIGHT), animate === true && panel.isVisible())
  })

  ipcMain.on(IPC.quit, () => app.quit())

  // Push live countdowns to the panel, but only while it is open.
  engine.on('change', (timers) => {
    if (panel.isVisible() && !panel.webContents.isDestroyed()) {
      panel.webContents.send(IPC.timersUpdate, timers)
    }
  })
  engine.on('focus', (state) => {
    if (!panel.webContents.isDestroyed()) panel.webContents.send(IPC.focusUpdate, state)
  })
  // Why: countdowns aren't sent while the panel is closed, so catch it up the moment it opens
  // instead of showing old times for a second.
  panel.on('show', () => {
    panel.webContents.send(IPC.timersUpdate, engine.snapshot())
    panel.webContents.send(IPC.focusUpdate, engine.focusState())
  })
}
