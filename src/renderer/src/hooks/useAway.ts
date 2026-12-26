import { useEffect, useState } from 'react'
import type { AwayState } from '@shared/types'

/** Whether timers are waiting because you're away, and the first-time note (kept in step with the engine). */
export function useAway(): AwayState {
  const [away, setAway] = useState<AwayState>({ waiting: false, note: 'none' })

  useEffect(() => {
    let live = true
    window.otium.getAway().then((a) => live && setAway(a))
    const unsubscribe = window.otium.onAway(setAway)
    return () => {
      live = false
      unsubscribe()
    }
  }, [])

  return away
}
