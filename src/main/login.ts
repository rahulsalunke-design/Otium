import { app } from 'electron'
import { getOpenAtLogin, saveOpenAtLogin } from './store'

// Why: a break app you have to remember to open is one you forget on the days you need it most.
/**
 * Open at Login: macOS starts Otium when you log in. Only the installed app
 * registers itself; the development build never does.
 */
export function applyOpenAtLogin(): void {
  if (!app.isPackaged) return
  app.setLoginItemSettings({ openAtLogin: getOpenAtLogin() })
}

// Why: save the choice as well as telling macOS, so it's still respected the next time Otium
// opens.
export function setOpenAtLogin(on: boolean): void {
  saveOpenAtLogin(on)
  applyOpenAtLogin()
}
