import { contextBridge, ipcRenderer } from 'electron'
import { IPC, type AwayState, type FocusState, type OtiumApi, type TimerSnapshot, type TourState } from '@shared/types'

// Why: the panel gets this short list of named requests and nothing else. Even if something
// went wrong in the page, it couldn't reach your files or the rest of the Mac.
// The only doorway between the panel and the engine.
const api: OtiumApi = {
  getTimers: () => ipcRenderer.invoke(IPC.getTimers),
  timerAction: (id, action) => ipcRenderer.invoke(IPC.timerAction, id, action),
  onTimers: (listener) => {
    const handler = (_e: unknown, timers: TimerSnapshot[]) => listener(timers)
    ipcRenderer.on(IPC.timersUpdate, handler)
    return () => ipcRenderer.removeListener(IPC.timersUpdate, handler)
  },
  getReminders: () => ipcRenderer.invoke(IPC.getReminders),
  setReminders: (reminders) => ipcRenderer.invoke(IPC.setReminders, reminders),
  previewSound: (sound) => ipcRenderer.send(IPC.previewSound, sound),
  getAppearance: () => ipcRenderer.invoke(IPC.getAppearance),
  setAppearance: (appearance) => ipcRenderer.invoke(IPC.setAppearance, appearance),
  resizePanel: (height, animate) => ipcRenderer.send(IPC.resizePanel, height, animate === true),
  closeBreak: () => ipcRenderer.send(IPC.closeBreak),
  getFocus: () => ipcRenderer.invoke(IPC.focusGet),
  startFocus: (minutes) => ipcRenderer.invoke(IPC.focusStart, minutes),
  endFocus: () => ipcRenderer.invoke(IPC.focusEnd),
  onFocus: (listener) => {
    const handler = (_e: unknown, focus: FocusState) => listener(focus)
    ipcRenderer.on(IPC.focusUpdate, handler)
    return () => ipcRenderer.removeListener(IPC.focusUpdate, handler)
  },
  getAwaySettings: () => ipcRenderer.invoke(IPC.getAwaySettings),
  setAwaySettings: (settings) => ipcRenderer.invoke(IPC.setAwaySettings, settings),
  getAway: () => ipcRenderer.invoke(IPC.awayGet),
  onAway: (listener) => {
    const handler = (_e: unknown, away: AwayState) => listener(away)
    ipcRenderer.on(IPC.awayUpdate, handler)
    return () => ipcRenderer.removeListener(IPC.awayUpdate, handler)
  },
  answerAwayNote: (keepOn) => ipcRenderer.invoke(IPC.awayAnswer, keepOn),
  getOpenAtLogin: () => ipcRenderer.invoke(IPC.loginGet),
  setOpenAtLogin: (on) => ipcRenderer.send(IPC.loginSet, on),
  getTour: () => ipcRenderer.invoke(IPC.tourGet),
  tourAct: (action) => ipcRenderer.send(IPC.tourAct, action),
  onTour: (listener) => {
    const handler = (_e: unknown, tour: TourState) => listener(tour)
    ipcRenderer.on(IPC.tourUpdate, handler)
    return () => ipcRenderer.removeListener(IPC.tourUpdate, handler)
  },
  closePet: () => ipcRenderer.send(IPC.closePet),
  previewPet: () => ipcRenderer.send(IPC.previewPet),
  quit: () => ipcRenderer.send(IPC.quit)
}

contextBridge.exposeInMainWorld('otium', api)
