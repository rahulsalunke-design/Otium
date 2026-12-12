import { contextBridge, ipcRenderer } from 'electron'
import { IPC, type FocusState, type OtiumApi, type TimerSnapshot } from '@shared/types'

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
  closePet: () => ipcRenderer.send(IPC.closePet),
  previewPet: () => ipcRenderer.send(IPC.previewPet),
  quit: () => ipcRenderer.send(IPC.quit)
}

contextBridge.exposeInMainWorld('otium', api)
