import { useEffect, useState } from 'react'
import { BUILT_IN_COPY, PETS, themeForTime, type PetId, type TimerSnapshot } from '@shared/types'
import { useTimers } from '../hooks/useTimers'
import { formatCountdown } from '../lib/time'
import { PetArt } from './PetArt'

const petName = (pet: PetId) => PETS.find((p) => p.id === pet)?.label ?? ''

// Why: same wording as the notification for built-in reminders, so the two never say different
// things.
function message(t: TimerSnapshot): { title: string; body: string } {
  const copy = t.builtIn ? BUILT_IN_COPY[t.id] : undefined
  return copy ?? { title: t.label, body: 'Time for a little break.' }
}

// Why: the pet delivers the reminder in a friendlier voice and shows the time left, so you know
// how long the break is without opening the panel.
/**
 * The break pet's little window (see main/petWindow.ts): the pet pops up in
 * the corner with a speech bubble. Clicking the pet or ✕ sends it away.
 */
export function PetScreen({ id }: { id: string }) {
  const timers = useTimers()
  const [pet, setPet] = useState<PetId>('none')
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.pet = ''
    window.otium.getAppearance().then((a) => {
      document.documentElement.dataset.theme = a.theme === 'follow-day' ? themeForTime(new Date()) : a.theme
      setPet(a.pet)
    })
  }, [])

  // Why: wait for the goodbye animation before closing the window, unless the Mac is set to
  // reduce motion.
  const leave = () => {
    setLeaving(true)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => window.otium.closePet(), reduced ? 0 : 260)
  }

  if (pet === 'none') return null

  const t = timers?.find((x) => x.id === id)
  const preview = id === 'preview'
  const { title, body } = preview
    ? { title: `Hi, I'm ${petName(pet)}!`, body: "I'll pop by when it's time for a break." }
    : t
      ? message(t)
      : { title: '', body: '' }
  const onBreak = t?.status === 'cooldown'

  return (
    <div className={`pet-scene ${leaving ? 'is-leaving' : ''}`}>
      <div className="pet-bubble" role="status">
        <button type="button" className="pet-close" onClick={leave} aria-label="Dismiss" title="Dismiss">
          ×
        </button>
        <p className="pet-title">{title}</p>
        <p className="pet-text">{body}</p>
        {onBreak && t && (
          <p className="pet-timer">
            Break <span>{formatCountdown(t.remainingMs)}</span>
          </p>
        )}
      </div>
      <button type="button" className="pet-friend" onClick={leave} aria-label={`${petName(pet)}. Click to dismiss`}>
        <PetArt pet={pet} size={84} animated />
      </button>
    </div>
  )
}
