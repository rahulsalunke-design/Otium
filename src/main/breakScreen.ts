import { join } from 'node:path'
import { BrowserWindow, app, ipcMain, screen, type Rectangle } from 'electron'
import { IPC } from '@shared/types'
import type { TimerEngine } from './timers'
import { getReminders } from './store'

// Why: a sound or a notification is easy to ignore, and some people asked for the whole screen
// to tell them to stop (from usability testing). It's off by default and set per reminder,
// because a takeover is a strong nudge.
/**
 * Full-screen break: while a reminder's break (cooldown) runs, a soft grey
 * layer covers every display with the reminder, the time left and two
 * buttons. It never traps you: Esc or Close hides it (the break carries on in
 * the menu bar), and it has nothing to type into. It closes by itself when
 * the break ends or is ended early.
 */
let windows: BrowserWindow[] = []
let breakId: string | null = null

// Why: one see-through window per display. Covering only one screen would leave the work
// visible on the other.
function openWindow(bounds: Rectangle, id: string, takeFocus: boolean): BrowserWindow {
  const win = new BrowserWindow({
    ...bounds,
    show: false,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    hasShadow: false,
    enableLargerThanScreen: true,
    webPreferences: {
      preload: join(import.meta.dirname, '../preload/index.cjs'),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false
    }
  })
  // Above other apps, full-screen ones and every Space, like a screen saver.
  win.setAlwaysOnTop(true, 'screen-saver')
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  win.webContents.on('will-navigate', (e) => e.preventDefault())

  const hash = `break=${encodeURIComponent(id)}`
  if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(`${process.env.ELECTRON_RENDERER_URL}#${hash}`)
  } else {
    win.loadFile(join(import.meta.dirname, '../renderer/index.html'), { hash })
  }

  win.once('ready-to-show', () => {
    if (win.isDestroyed()) return
    if (takeFocus) {
      // Focus, so Esc works straight away. There's nothing to type into, so
      // keys pressed by accident just do nothing.
      app.focus({ steal: true })
      win.show()
      win.focus()
    } else {
      win.showInactive()
    }
  })
  win.on('closed', () => {
    windows = windows.filter((w) => w !== win)
  })
  return win
}

// Why: if another break is already on screen, replace it. Two layers on top of each other would
// be confusing to close.
export function showBreak(id: string): void {
  closeBreak()
  breakId = id
  // The screen with the pointer gets keyboard focus; the others are just covered.
  const active = screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
  windows = screen.getAllDisplays().map((d) => openWindow(d.bounds, id, d.id === active.id))
}

// Why: leaving must always be quick and clean, and put you back where you were working.
export function closeBreak(): void {
  const open = windows.filter((w) => !w.isDestroyed())
  windows = []
  breakId = null
  for (const w of open) w.close()
  // Hand focus back to the app you were using.
  if (open.length && !BrowserWindow.getAllWindows().some((w) => w.isVisible())) app.hide()
}

// Why: it listens to the timers instead of being called by them, so the timer code doesn't need
// to know this feature exists.
export function setupBreakScreen(engine: TimerEngine): void {
  ipcMain.on(IPC.closeBreak, (e) => {
    if (windows.some((w) => !w.isDestroyed() && w.webContents === e.sender)) closeBreak()
  })

  engine.on('fired', (timer) => {
    if (timer.status !== 'cooldown') return
    if (getReminders().find((r) => r.id === timer.id)?.fullScreen) showBreak(timer.id)
  })

  // Keep the countdown live, and close when the break is over.
  engine.on('change', (timers) => {
    if (!breakId) return
    const t = timers.find((x) => x.id === breakId)
    if (!t || t.status !== 'cooldown') return closeBreak()
    for (const w of windows) if (!w.isDestroyed()) w.webContents.send(IPC.timersUpdate, timers)
  })
}
