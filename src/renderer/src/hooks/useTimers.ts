import { useEffect, useState } from 'react'
import type { TimerSnapshot } from '@shared/types'

// Why: the panel, the break screen and the pet all need the same live times, so they share this
// instead of each fetching their own.
/**
 * Live timer data pushed from the engine (about once a second while the panel
 * is open). `null` until the first answer arrives.
 */
export function useTimers(): TimerSnapshot[] | null {
  const [timers, setTimers] = useState<TimerSnapshot[] | null>(null)

  useEffect(() => {
    let active = true
    window.otium.getTimers().then((t) => active && setTimers(t))
    const unsubscribe = window.otium.onTimers(setTimers)
    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  return timers
}
