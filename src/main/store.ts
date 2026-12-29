import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { app } from 'electron'
import Store from 'electron-store'
import {
  AWAY_AFTER_CHOICES,
  BUILT_IN_REMINDERS,
  DEFAULT_AWAY,
  DEFAULT_APPEARANCE,
  PET_IDS,
  THEME_CHOICES,
  type Appearance,
  type AwaySettings,
  type PetId,
  type ThemeChoice,
  DEFAULT_ICON,
  DEFAULT_SOUND,
  ICON_IDS,
  MAX_COOLDOWN,
  MAX_LABEL_LENGTH,
  MAX_MINUTES,
  MAX_REMINDERS,
  MIN_MINUTES,
  SOUND_IDS,
  type IconId,
  type Reminder,
  type SoundId
} from '@shared/types'

// Why: everything stays in one small file on this Mac. There's no account and nothing is sent
// anywhere.
interface Settings {
  reminders: Reminder[]
  appearance: Appearance
  away: AwaySettings
  /** The first-time "your timers waited" note has been answered. */
  awayNoteSeen: boolean
  /** Start Otium when you log in to your Mac (on by default). */
  openAtLogin: boolean
  /** The tutorial was finished or skipped. Missing for people who had Otium before it existed. */
  tourSeen?: boolean
  /** Old format (v1): minutes per built-in reminder. Migrated on first load. */
  durations?: Record<string, number>
}

// Why: checked before the settings file is made below, because that is the only moment a new
// install looks different from an old one.
const newInstall = !existsSync(join(app.getPath('userData'), 'config.json'))

// Saved as JSON in ~/Library/Application Support/Otium/config.json
const store = new Store<Settings>({
  defaults: { reminders: BUILT_IN_REMINDERS, appearance: DEFAULT_APPEARANCE, away: DEFAULT_AWAY, awayNoteSeen: false, openAtLogin: true }
})
if (newInstall) {
  store.set('tourSeen', false)
  // Why: starting at login should be your choice, so new installs are asked in the tutorial.
  // People who already have Otium keep what they had.
  store.set('openAtLogin', false)
}

// Why: ids are also used in window addresses (#break=…, #pet=…), so only plain letters, numbers
// and dashes are allowed.
const ID_PATTERN = /^[A-Za-z0-9-]{1,64}$/

// Why: an interval of 0 would make a reminder go off every second, so out-of-range numbers are
// pulled back to the nearest allowed one.
function cleanMinutes(value: unknown, fallback: number): number {
  const n = Math.round(Number(value))
  return Number.isFinite(n) ? Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, n)) : fallback
}

/** Whole minutes from 0 (no break) to MAX_COOLDOWN. Older saves have none: they get the default. */
function cleanCooldown(value: unknown, fallback: number): number {
  const n = Math.round(Number(value))
  return value !== undefined && value !== null && Number.isFinite(n) ? Math.min(MAX_COOLDOWN, Math.max(0, n)) : fallback
}

/** Unknown or missing sounds (e.g. reminders saved before sounds existed) get the default. */
function cleanSound(value: unknown, fallback: SoundId): SoundId {
  return SOUND_IDS.includes(value as SoundId) ? (value as SoundId) : fallback
}

/** Unknown or missing icons (e.g. reminders saved before icons existed) get the default. */
function cleanIcon(value: unknown, fallback: IconId): IconId {
  return ICON_IDS.includes(value as IconId) ? (value as IconId) : fallback
}

// Why: the saved file can be old, edited by hand or damaged. Repairing it here means Otium
// always opens with working reminders, and each new feature gets a sensible default for people
// updating from an older version.
/**
 * Turns whatever was sent or saved into a safe list: every built-in reminder
 * present exactly once (with its own name), custom ones with a valid id and
 * name, minutes in range, and no more than MAX_REMINDERS in total.
 */
export function cleanReminders(input: unknown): Reminder[] {
  // Why: only a missing or damaged list falls back to the defaults. An empty one is a real
  // choice: someone deleted everything.
  const items: unknown[] = Array.isArray(input) ? input : BUILT_IN_REMINDERS
  const byId = new Map<string, Record<string, unknown>>()
  for (const item of items as Record<string, unknown>[]) {
    if (item && typeof item === 'object' && typeof item.id === 'string' && !byId.has(item.id)) {
      byId.set(item.id, item)
    }
  }

  // Why: a built-in that isn't in the list was deleted, so it isn't put back.
  const builtIns = BUILT_IN_REMINDERS.filter((def) => byId.has(def.id)).map((def) => {
    const saved = byId.get(def.id)
    return {
      ...def,
      minutes: cleanMinutes(saved?.minutes, def.minutes),
      enabled: typeof saved?.enabled === 'boolean' ? saved.enabled : def.enabled,
      sound: cleanSound(saved?.sound, def.sound),
      icon: cleanIcon(saved?.icon, def.icon),
      // Older saves have no autoStart: those reminders keep starting on their own.
      autoStart: saved?.autoStart !== false,
      cooldown: cleanCooldown(saved?.cooldown, def.cooldown),
      fullScreen: saved?.fullScreen === true
    }
  })

  const builtInIds = new Set(BUILT_IN_REMINDERS.map((r) => r.id))
  const custom: Reminder[] = []
  for (const [id, item] of byId) {
    if (builtInIds.has(id) || !ID_PATTERN.test(id)) continue
    const label = typeof item.label === 'string' ? item.label.trim().slice(0, MAX_LABEL_LENGTH).trim() : ''
    if (!label) continue
    custom.push({
      id,
      label,
      minutes: cleanMinutes(item.minutes, 30),
      enabled: item.enabled !== false,
      builtIn: false,
      sound: cleanSound(item.sound, DEFAULT_SOUND),
      icon: cleanIcon(item.icon, DEFAULT_ICON),
      autoStart: item.autoStart !== false,
      cooldown: cleanCooldown(item.cooldown, 0),
      fullScreen: item.fullScreen === true
    })
  }

  return [...builtIns, ...custom].slice(0, MAX_REMINDERS)
}

// Why: the first version stored settings differently. Updating shouldn't make anyone set their
// intervals again.
/** Carries intervals saved by v1 (`durations`) over to the reminders list. */
function migrate(): void {
  const old = store.get('durations')
  if (!old) return
  const reminders = store.get('reminders').map((r) =>
    r.builtIn && r.id in old ? { ...r, minutes: cleanMinutes(old[r.id], r.minutes) } : r
  )
  store.set('reminders', cleanReminders(reminders))
  store.delete('durations')
}

export function getReminders(): Reminder[] {
  migrate()
  return cleanReminders(store.get('reminders'))
}

export function saveReminders(input: unknown): Reminder[] {
  const reminders = cleanReminders(input)
  store.set('reminders', reminders)
  return reminders
}

// Why: a theme or pet that no longer exists should fall back to the default, not leave the
// panel unstyled.
/** Keeps the appearance settings to known values. */
export function cleanAppearance(input: unknown): Appearance {
  const a = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  return {
    theme: THEME_CHOICES.includes(a.theme as ThemeChoice) ? (a.theme as ThemeChoice) : DEFAULT_APPEARANCE.theme,
    glass: a.glass === true,
    pet: PET_IDS.includes(a.pet as PetId) ? (a.pet as PetId) : DEFAULT_APPEARANCE.pet
  }
}

export function getAppearance(): Appearance {
  return cleanAppearance(store.get('appearance'))
}

export function saveAppearance(input: unknown): Appearance {
  const appearance = cleanAppearance(input)
  store.set('appearance', appearance)
  return appearance
}

/** Keeps the away settings to known values. Everything is on unless clearly switched off. */
export function cleanAway(input: unknown): AwaySettings {
  const a = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  return {
    enabled: a.enabled !== false,
    afterMinutes: AWAY_AFTER_CHOICES.find((m) => m === a.afterMinutes) ?? DEFAULT_AWAY.afterMinutes,
    countMedia: a.countMedia !== false,
    freshAfterLong: a.freshAfterLong !== false
  }
}

export function getAwaySettings(): AwaySettings {
  return cleanAway(store.get('away'))
}

export function saveAwaySettings(input: unknown): AwaySettings {
  const away = cleanAway(input)
  store.set('away', away)
  return away
}

export function getAwayNoteSeen(): boolean {
  return store.get('awayNoteSeen') === true
}

export function saveAwayNoteSeen(): void {
  store.set('awayNoteSeen', true)
}

// Why: people who already use Otium know how it works, so only a new install says a clear "no".
export function getTourSeen(): boolean {
  return store.get('tourSeen') !== false
}

export function saveTourSeen(): void {
  store.set('tourSeen', true)
}

// Why: anything except a clear "off" counts as on, because on is the default.
export function getOpenAtLogin(): boolean {
  return store.get('openAtLogin') !== false
}

export function saveOpenAtLogin(on: boolean): void {
  store.set('openAtLogin', on)
}
