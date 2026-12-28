// Why: one source of truth. The engine and the panel run as separate programs, and this file is
// the agreement between them: change something here and TypeScript points at every place that
// has to follow.
// Shapes and names shared by the main process (engine) and the panel (UI).

/** cooldown: the reminder just went off and its break is running; the next countdown starts after it. */
export type TimerStatus = 'running' | 'paused' | 'stopped' | 'cooldown'
export type TimerAction = 'start' | 'pause' | 'reset' | 'snooze'

// Why: a few distinct sounds, so you can recognise a reminder by ear. None is there for quiet
// offices.
/** Otium's own sounds (made by scripts/make-sounds.py), plus silence. */
export const SOUNDS = [
  { id: 'chime', label: 'Chime' },
  { id: 'droplet', label: 'Droplet' },
  { id: 'rise', label: 'Rise' },
  { id: 'bowl', label: 'Bowl' },
  { id: 'none', label: 'None' }
] as const
export type SoundId = (typeof SOUNDS)[number]['id']
export const SOUND_IDS: readonly SoundId[] = SOUNDS.map((s) => s.id)
/** Sound for reminders the user adds. */
export const DEFAULT_SOUND: SoundId = 'chime'

// Why: an icon is recognised faster than a word, which is what makes the Glance view work.
/** Icons a reminder can show (drawn by the panel with Lucide icons). */
export const ICONS = [
  { id: 'stand', label: 'Standing' },
  { id: 'water', label: 'Water' },
  { id: 'eye', label: 'Eye' },
  { id: 'stretch', label: 'Move & stretch' },
  { id: 'walk', label: 'Walk' },
  { id: 'breathe', label: 'Breathe' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'meal', label: 'Meal' },
  { id: 'snack', label: 'Snack' },
  { id: 'pill', label: 'Medicine' },
  { id: 'dumbbell', label: 'Exercise' },
  { id: 'heart', label: 'Heart' },
  { id: 'brain', label: 'Mind' },
  { id: 'book', label: 'Read' },
  { id: 'music', label: 'Music' },
  { id: 'leaf', label: 'Nature' },
  { id: 'sun', label: 'Sun' },
  { id: 'moon', label: 'Moon' },
  { id: 'smile', label: 'Smile' },
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'bell', label: 'Bell' }
] as const
export type IconId = (typeof ICONS)[number]['id']
export const ICON_IDS: readonly IconId[] = ICONS.map((i) => i.id)
/** Icon for reminders the user adds. */
export const DEFAULT_ICON: IconId = 'bell'

// Why: sometimes you want exact times and buttons, but mostly just "how long until the next
// one?". Each view does one of those well.
/** How the panel shows reminders: full cards, or a compact grid of rings. */
export type PanelView = 'list' | 'glance'

// Why: Otium sits on your screen all day, so it should feel like yours and suit the time of
// day.
/** Colour themes. Each has a light and a dark version (it follows the Mac). */
export const THEMES = [
  { id: 'sage', label: 'Sage', swatch: { light: '#f7f7f5', dark: '#1c1c1e', accent: '#4f7f6f' } },
  { id: 'dusk', label: 'Dusk', swatch: { light: '#faf5f0', dark: '#221c22', accent: '#c26a43' } },
  { id: 'dawn', label: 'Dawn', swatch: { light: '#fdf6f5', dark: '#1f1b1e', accent: '#c96a7e' } },
  { id: 'travertine', label: 'Travertine', swatch: { light: '#f1ece2', dark: '#22201b', accent: '#6c7745' } },
  { id: 'tide', label: 'Tide', swatch: { light: '#f4f7f9', dark: '#171c20', accent: '#33769f' } },
  { id: 'graphite', label: 'Graphite', swatch: { light: '#f5f5f5', dark: '#161616', accent: '#2b2b2b' } }
] as const
export type ThemeId = (typeof THEMES)[number]['id']
/** A theme, or "follow-day": Dawn in the morning, Sage at midday, Dusk in the evening. */
export type ThemeChoice = ThemeId | 'follow-day'
export const THEME_CHOICES: readonly ThemeChoice[] = [...THEMES.map((t) => t.id), 'follow-day']

// Why: a reminder with a face is a gentler nudge than a notification. The default is none, so
// it's never a surprise.
/** Break pets: a small friend that pops up in the corner when a reminder goes off. */
export const PETS = [
  { id: 'none', label: 'None' },
  { id: 'mochi', label: 'Mochi', kind: 'cat' },
  { id: 'biscuit', label: 'Biscuit', kind: 'puppy' },
  { id: 'clover', label: 'Clover', kind: 'bunny' },
  { id: 'hoot', label: 'Hoot', kind: 'owl' },
  { id: 'pip', label: 'Pip', kind: 'penguin' },
  { id: 'pebble', label: 'Pebble', kind: 'blob' },
  { id: 'sprout', label: 'Sprout', kind: 'plant' },
  { id: 'puff', label: 'Puff', kind: 'cloud' }
] as const
export type PetId = (typeof PETS)[number]['id']
export const PET_IDS: readonly PetId[] = PETS.map((p) => p.id)

export interface Appearance {
  theme: ThemeChoice
  /** Frosted, see-through panel using macOS's own blur. */
  glass: boolean
  /** Break pet, or 'none' for just the notification. */
  pet: PetId
}
export const DEFAULT_APPEARANCE: Appearance = { theme: 'sage', glass: false, pet: 'none' }

// Why: the app icon is a setting sun, and this carries the idea into the panel: rose in the
// morning, neutral at midday, warm in the evening.
/** Which theme "Follow the day" uses at a given time. */
export function themeForTime(date: Date): ThemeId {
  const h = date.getHours()
  if (h >= 5 && h < 11) return 'dawn'
  if (h >= 11 && h < 17) return 'sage'
  return 'dusk'
}

// Why: everything about a reminder is set per reminder, because an eye break and a lunch break
// need different sounds, breaks and rhythms.
/** One reminder: a built-in one (stand, water, eyes) or one the user added. */
export interface Reminder {
  id: string
  label: string
  /** Interval in minutes. */
  minutes: number
  enabled: boolean
  /** Built-in reminders can be switched off and retimed, but not renamed or deleted. */
  builtIn: boolean
  /** Played when the reminder goes off. */
  sound: SoundId
  icon: IconId
  /** Start counting by itself when Otium opens (e.g. at login). Otherwise it waits for ▶. */
  autoStart: boolean
  /** Minutes of break after it goes off before the next countdown starts (0 = restart straight away). */
  cooldown: number
  /** During the break, a soft grey layer covers the whole screen with the time left (needs a cooldown). */
  fullScreen: boolean
}

// Why: useful from the first minute with nothing to set up: standing, water, and eyes every 20
// minutes (the 20-20-20 rule). Stand up has a 3 minute break because you leave the desk for it.
export const BUILT_IN_REMINDERS: Reminder[] = [
  { id: 'stand', label: 'Stand up', minutes: 45, enabled: true, builtIn: true, sound: 'rise', icon: 'stand', autoStart: true, cooldown: 3, fullScreen: false },
  { id: 'water', label: 'Water', minutes: 60, enabled: true, builtIn: true, sound: 'droplet', icon: 'water', autoStart: true, cooldown: 0, fullScreen: false },
  { id: 'eyes', label: 'Eye break', minutes: 20, enabled: true, builtIn: true, sound: 'bowl', icon: 'eye', autoStart: true, cooldown: 0, fullScreen: false }
]

/** Notification text for the built-in reminders. Custom ones use their name. */
export const BUILT_IN_COPY: Record<string, { title: string; body: string }> = {
  stand: { title: 'Time to stand up', body: 'Stretch, roll your shoulders, take a few steps.' },
  water: { title: 'Time for some water', body: 'Take a few sips. Your body will thank you.' },
  eyes: { title: 'Rest your eyes', body: 'Look at something 20 feet away for 20 seconds.' }
}

// Why: limits that keep the panel usable: at most 10 reminders so the list stays easy to scan,
// and names short enough for one row.
export const MIN_MINUTES = 1
export const MAX_MINUTES = 240
export const MAX_REMINDERS = 10
export const MAX_LABEL_LENGTH = 30
export const SNOOZE_MINUTES = 5
/** Cooldown choices in Edit reminders, in minutes (0 = off). Kept within SNOOZE_OFFER_MS. */
export const COOLDOWN_CHOICES = [0, 1, 2, 3, 4, 5, 10] as const
export const MAX_COOLDOWN = 10
/** How long after a reminder the panel keeps offering "Snooze". */
export const SNOOZE_OFFER_MS = 10 * 60 * 1000

// Why: a picture of one clock at one moment. The panel draws from this and never does its own
// counting, so the two can't disagree.
export interface TimerSnapshot {
  id: string
  label: string
  builtIn: boolean
  sound: SoundId
  icon: IconId
  status: TimerStatus
  /** Full reminder length, in ms. */
  durationMs: number
  /** Break after it goes off, in ms (0 = none). */
  cooldownMs: number
  /** Length of the current countdown (the full length, 5 min when snoozed, or the break during cooldown). */
  cycleMs: number
  remainingMs: number
  /** When it will go off, or when its break ends (epoch ms); only while running or in cooldown. */
  endsAt: number | null
  snoozed: boolean
  /** When it last went off (epoch ms). */
  lastFiredAt: number | null
}

// Why: reminders don't know you're in a meeting. This is one way to say "not now" to all of
// them.
/**
 * Focus mode: pauses every timer at once (for a meeting, a presentation, deep
 * work). When it ends, the timers that were counting start again fresh from
 * their full length. `endsAt` is null for "until I end it".
 */
export interface FocusState {
  active: boolean
  endsAt: number | null
}
// Why: a short list, so choosing takes a second. "Until tomorrow" isn't here because its length
// depends on the time of day (see untilTomorrow in lib/time.ts).
export const FOCUS_CHOICES = [
  { minutes: 30, label: '30 minutes' },
  { minutes: 60, label: '1 hour' },
  { minutes: null, label: 'Until I end it' }
] as const
/** Long enough for "until tomorrow morning", which can be up to about 29 hours away. */
export const MAX_FOCUS_MINUTES = 36 * 60

// Why: this is about you and your Mac, not about one reminder, so it's one choice for the whole
// app. On by default, because a reminder that rings to an empty chair helps nobody.
export interface AwaySettings {
  /** Timers wait while you're away. */
  enabled: boolean
  /** Minutes without touching the mouse or keyboard before you count as away. */
  afterMinutes: number
  /** Videos and calls count as being here, even if you touch nothing. */
  countMedia: boolean
  /** After LONG_AWAY_MINUTES, countdowns start from the full length instead of carrying on. */
  freshAfterLong: boolean
}
export const AWAY_AFTER_CHOICES = [2, 3, 5, 10] as const
export const LONG_AWAY_MINUTES = 15
export const DEFAULT_AWAY: AwaySettings = { enabled: true, afterMinutes: 3, countMedia: true, freshAfterLong: true }

/** What the panel says about being away. */
export interface AwayState {
  /** Timers are waiting right now. */
  waiting: boolean
  /** The note shown the first time you come back, until you answer it. */
  note: 'none' | 'continued' | 'fresh'
}

// Why: Otium opens as a small icon and stays quiet for 20 minutes, so new people can't tell
// what it does. The tutorial lets them try it in about a minute.
/** Everything the tutorial's buttons can ask for. */
export const TOUR_ACTIONS = ['begin', 'next', 'back', 'skip', 'fewer', 'more', 'pause', 'play', 'reset', 'fire', 'snooze'] as const
export type TourAction = (typeof TOUR_ACTIONS)[number]
/** The step where you set your Stand up time. From here on the panel's real header shows. */
export const TOUR_YOURS_STEP = 4
/** After it, two steps put a spotlight on a real button. */
export const TOUR_FOCUS_STEP = 5
export const TOUR_LAST_STEP = 6
/** The practice reminder starts here, so there's something to change. */
export const TOUR_START_MINUTES = 5

export interface TourState {
  /** 0 to TOUR_LAST_STEP, or null when the tutorial isn't showing. */
  step: number | null
  /** The time picked for the practice reminder. */
  minutes: number
  /** The practice reminder, once it's counting. */
  timer: TimerSnapshot | null
  /** Pause has been tried. */
  tried: boolean
  snoozed: boolean
}

// Why: both sides use these names, so a typing mistake shows up as an error instead of a button
// that silently does nothing.
/** Message names between the panel and the engine. */
export const IPC = {
  getTimers: 'timers:get',
  timerAction: 'timers:action',
  timersUpdate: 'timers:update',
  getReminders: 'reminders:get',
  setReminders: 'reminders:set',
  getAppearance: 'appearance:get',
  setAppearance: 'appearance:set',
  previewSound: 'sound:preview',
  resizePanel: 'panel:resize',
  closeBreak: 'break:close',
  closePet: 'pet:close',
  focusGet: 'focus:get',
  focusStart: 'focus:start',
  focusEnd: 'focus:end',
  focusUpdate: 'focus:update',
  previewPet: 'pet:preview',
  getAwaySettings: 'away:get-settings',
  setAwaySettings: 'away:set-settings',
  awayGet: 'away:get',
  awayUpdate: 'away:update',
  awayAnswer: 'away:answer',
  loginGet: 'login:get',
  loginSet: 'login:set',
  tourGet: 'tour:get',
  tourAct: 'tour:act',
  tourUpdate: 'tour:update',
  quit: 'app:quit'
} as const

/** What the panel can call. Exposed as `window.otium` by the preload script. */
export interface OtiumApi {
  getTimers(): Promise<TimerSnapshot[]>
  timerAction(id: string, action: TimerAction): Promise<void>
  onTimers(listener: (timers: TimerSnapshot[]) => void): () => void
  getReminders(): Promise<Reminder[]>
  setReminders(reminders: Reminder[]): Promise<Reminder[]>
  getAppearance(): Promise<Appearance>
  /** Saves the appearance and applies it. */
  setAppearance(appearance: Appearance): Promise<Appearance>
  previewSound(sound: SoundId): void
  /** Fits the window to the panel; `animate` glides to the new height (used when switching views). */
  resizePanel(height: number, animate?: boolean): void
  /** Closes the full-screen break (the break itself carries on in the menu bar). */
  closeBreak(): void
  getFocus(): Promise<FocusState>
  /** Pauses every timer, for `minutes` or (null) until focus is ended. */
  startFocus(minutes: number | null): Promise<void>
  /** Ends focus now; the paused timers start fresh. */
  endFocus(): Promise<void>
  onFocus(listener: (focus: FocusState) => void): () => void
  getAwaySettings(): Promise<AwaySettings>
  /** Saves the away settings and applies them. */
  setAwaySettings(settings: AwaySettings): Promise<AwaySettings>
  getAway(): Promise<AwayState>
  onAway(listener: (away: AwayState) => void): () => void
  /** Answers the first-time note: keep pausing when away, or turn it off. */
  answerAwayNote(keepOn: boolean): Promise<void>
  getOpenAtLogin(): Promise<boolean>
  setOpenAtLogin(on: boolean): void
  getTour(): Promise<TourState>
  /** Presses one of the tutorial's buttons ('begin' starts or replays it). */
  tourAct(action: TourAction): void
  onTour(listener: (tour: TourState) => void): () => void
  /** Sends the break pet away. */
  closePet(): void
  /** Shows the chosen pet for a few seconds, to see what it looks like. */
  previewPet(): void
  quit(): void
}
