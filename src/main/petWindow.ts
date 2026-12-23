import { join } from 'node:path'
import { BrowserWindow, app, ipcMain, screen } from 'electron'
import { IPC } from '@shared/types'
import type { TimerEngine } from './timers'
import { getAppearance, getReminders } from './store'

// Why: a full-screen break is strong. This is the friendlier nudge: it gets your attention
// without covering your work. There's one pet for all reminders, because reminders you make
// yourself have no natural animal.
/**
 * The break pet: a small see-through window in the bottom-right corner of the
 * screen you're on, with the pet and a speech bubble. It never takes the
 * keyboard (you can keep typing), stays out of the way of the Dock, and leaves
 * when the break ends, after a short while if there's no break, or on a click.
 */
const WIDTH = 320
const HEIGHT = 170
const MARGIN = 14
/** How long the pet stays for a reminder without a cooldown. */
const STAY_MS = 30_000
// Why: long enough to see the pet move when you pick it in Appearance, short enough not to need
// dismissing.
const PREVIEW_MS = 6_000

let win: BrowserWindow | null = null
let petFor: string | null = null
let leaveTimer: NodeJS.Timeout | undefined

// Why: every way of leaving (a click, the break ending, time running out) comes through here,
// so no timer or window is left behind.
export function closePet(): void {
  clearTimeout(leaveTimer)
  leaveTimer = undefined
  petFor = null
  if (win && !win.isDestroyed()) win.close()
  win = null
}

/** `id` is the reminder that went off, or 'preview' from Appearance. */
export function showPet(id: string, stayMs: number | null): void {
  closePet()
  petFor = id
  const area = screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).workArea
  const w = new BrowserWindow({
    x: area.x + area.width - WIDTH - MARGIN,
    y: area.y + area.height - HEIGHT - MARGIN,
    width: WIDTH,
    height: HEIGHT,
    show: false,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    focusable: false, // clicks work, but your typing stays where it was
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      preload: join(import.meta.dirname, '../preload/index.cjs'),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false
    }
  })
  w.setAlwaysOnTop(true, 'floating')
  w.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  w.webContents.on('will-navigate', (e) => e.preventDefault())

  const hash = `pet=${encodeURIComponent(id)}`
  if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) {
    w.loadURL(`${process.env.ELECTRON_RENDERER_URL}#${hash}`)
  } else {
    w.loadFile(join(import.meta.dirname, '../renderer/index.html'), { hash })
  }
  w.once('ready-to-show', () => !w.isDestroyed() && w.showInactive())
  w.on('closed', () => {
    if (win === w) win = null
  })
  win = w
  if (stayMs !== null) leaveTimer = setTimeout(closePet, stayMs)
}

// Why: like the full-screen break, it listens to the timers, so it can be changed or removed
// without touching them.
export function setupPet(engine: TimerEngine): void {
  ipcMain.on(IPC.closePet, () => closePet())
  ipcMain.on(IPC.previewPet, () => {
    if (getAppearance().pet !== 'none') showPet('preview', PREVIEW_MS)
  })

  engine.on('fired', (timer) => {
    if (getAppearance().pet === 'none') return
    const onBreak = timer.status === 'cooldown'
    // A full-screen break already has the screen's attention.
    if (onBreak && getReminders().find((r) => r.id === timer.id)?.fullScreen) return
    // On a break, the pet stays (with the time left) until it ends.
    showPet(timer.id, onBreak ? null : STAY_MS)
  })

  engine.on('change', (timers) => {
    if (!petFor || petFor === 'preview' || !win || win.isDestroyed()) return
    const t = timers.find((x) => x.id === petFor)
    if (!t) return closePet()
    if (!leaveTimer && t.status !== 'cooldown') return closePet() // the break is over
    win.webContents.send(IPC.timersUpdate, timers)
  })
}
