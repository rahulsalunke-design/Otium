import type { OtiumApi } from '@shared/types'

declare global {
  interface Window {
    /** Provided by the preload script. */
    otium: OtiumApi
  }

  // Why: filled in when the app is built (see electron.vite.config.ts), for the About screen.
  const __APP_VERSION__: string
  const __APP_RELEASED__: string
}
