import { PETS, THEMES, themeForTime, type Appearance, type PetId, type ThemeChoice } from '@shared/types'
import { radioKeyDown } from '../lib/radioKeys'
import { PetArt } from './PetArt'

interface Props {
  value: Appearance
  onChange: (next: Appearance) => void
}

// Why: "Follow day" isn't one colour, so its swatch shows all three themes it moves through.
const FOLLOW_DAY_SWATCH = 'conic-gradient(from 200deg, #fdf6f5 0 33%, #f7f7f5 0 66%, #221c22 0)'
const label = (id: string) => THEMES.find((t) => t.id === id)?.label ?? id

/** Theme swatches, Glass and the break pet. Every change applies and saves straight away. */
export function AppearanceSection({ value, onChange }: Props) {
  const set = (patch: Partial<Appearance>) => onChange({ ...value, ...patch })
  // Picking a pet brings it out for a moment, so you can see it in place.
  const pickPet = (pet: PetId) => {
    set({ pet })
    if (pet !== 'none') window.otium.previewPet()
  }

  // Why: each swatch shows the light and dark side plus the accent, so you can judge a theme
  // before picking it.
  const option = (id: ThemeChoice, name: string, background: string, accent?: string) => (
    <button
      key={id}
      type="button"
      role="radio"
      aria-checked={value.theme === id}
      tabIndex={value.theme === id ? 0 : -1}
      className={`theme-opt ${value.theme === id ? 'is-selected' : ''}`}
      onClick={() => set({ theme: id })}
    >
      <span className="theme-dot" style={{ background }}>
        {accent && <span className="theme-accent" style={{ background: accent }} />}
      </span>
      <span className="theme-name">{name}</span>
    </button>
  )

  return (
    <div className="appearance">
      <div className="theme-grid" role="radiogroup" aria-label="Theme" onKeyDown={radioKeyDown}>
        {THEMES.map((t) =>
          option(
            t.id,
            t.label,
            `linear-gradient(135deg, ${t.swatch.light} 0 50%, ${t.swatch.dark} 50% 100%)`,
            t.swatch.accent
          )
        )}
        {option('follow-day', 'Follow day', FOLLOW_DAY_SWATCH)}
      </div>
      {value.theme === 'follow-day' && (
        <p className="hint">
          Dawn until 11:00, Sage until 17:00, then Dusk. Right now: {label(themeForTime(new Date()))}.
        </p>
      )}

      <label className="setting-line">
        <span>Glass background</span>
        <input
          type="checkbox"
          role="switch"
          className="switch"
          checked={value.glass}
          onChange={(e) => set({ glass: e.target.checked })}
        />
      </label>

      <div className="appear-sub" id="pet-label">
        Break pet
      </div>
      <p className="hint" id="pet-hint">
        A small friend pops up in the corner of your screen when a reminder goes off, and stays for the break.
      </p>
      <div
        className="pet-grid"
        role="radiogroup"
        aria-labelledby="pet-label"
        aria-describedby="pet-hint"
        onKeyDown={radioKeyDown}
      >
        {PETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={value.pet === p.id}
            tabIndex={value.pet === p.id ? 0 : -1}
            className={`pet-opt ${value.pet === p.id ? 'is-selected' : ''}`}
            onClick={() => pickPet(p.id)}
            title={'kind' in p ? `${p.label} the ${p.kind}` : 'No pet, just the notification'}
          >
            <span className="pet-opt-art">
              {p.id === 'none' ? <span className="pet-none" aria-hidden="true" /> : <PetArt pet={p.id} size={40} animated={value.pet === p.id} />}
            </span>
            <span className="theme-name">{p.label}</span>
          </button>
        ))}
      </div>
      {value.pet !== 'none' && (
        <button type="button" className="text-button pet-show" onClick={() => window.otium.previewPet()}>
          Show me
        </button>
      )}
    </div>
  )
}
