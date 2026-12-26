import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { AWAY_AFTER_CHOICES, LONG_AWAY_MINUTES, type AwaySettings } from '@shared/types'

// Why: some choices are about you and your Mac, not about one reminder. They live here, so Edit
// reminders stays only about reminders.
/** The Settings screen: what happens when you're away, and the way into Appearance. Saves as you go. */
export function SettingsSection({ onAppearance }: { onAppearance: () => void }) {
  const [away, setAway] = useState<AwaySettings | null>(null)

  useEffect(() => {
    window.otium.getAwaySettings().then(setAway)
  }, [])

  if (!away) return null
  const set = (patch: Partial<AwaySettings>) => {
    const next = { ...away, ...patch }
    setAway(next)
    window.otium.setAwaySettings(next)
  }

  const toggle = (key: 'enabled' | 'countMedia' | 'freshAfterLong', name: string, hint: string) => (
    <label className="set-row">
      <span className="set-text">
        {name}
        <span className="set-hint" id={`set-${key}`}>
          {hint}
        </span>
      </span>
      <input
        type="checkbox"
        role="switch"
        className="switch"
        aria-label={name}
        aria-describedby={`set-${key}`}
        checked={away[key]}
        onChange={(e) => set({ [key]: e.target.checked })}
      />
    </label>
  )

  return (
    <div className="settings">
      <h2 className="set-title">When you're away</h2>
      <div className="set-card">
        {toggle('enabled', "Pause when I'm away", "Timers wait until you're back")}
        {/* Why: these only mean something while pausing is on, so they step aside when it's off. */}
        {away.enabled && (
          <>
            <label className="set-row">
              <span className="set-text">Away after</span>
              <select
                className="sound-select"
                value={away.afterMinutes}
                onChange={(e) => set({ afterMinutes: Number(e.target.value) })}
              >
                {AWAY_AFTER_CHOICES.map((m) => (
                  <option key={m} value={m}>
                    {m} minutes
                  </option>
                ))}
              </select>
            </label>
            {toggle('countMedia', 'Count during videos and calls', "You're still sitting, so breaks still matter")}
            {toggle(
              'freshAfterLong',
              'Start fresh after a long time away',
              `${LONG_AWAY_MINUTES} minutes or more counts as a break`
            )}
          </>
        )}
      </div>

      <h2 className="set-title">Look</h2>
      <div className="set-card">
        <button type="button" className="set-row" onClick={onAppearance}>
          <span className="set-text">
            Appearance
            <span className="set-hint">Theme, glass and break pet</span>
          </span>
          <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
