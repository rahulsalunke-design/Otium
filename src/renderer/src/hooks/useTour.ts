import { useEffect, useState } from 'react'
import type { TourState } from '@shared/types'

/** The first-run tutorial, kept in step with the engine. null until the first answer arrives. */
export function useTour(): TourState | null {
  const [tour, setTour] = useState<TourState | null>(null)

  useEffect(() => {
    let live = true
    window.otium.getTour().then((t) => live && setTour(t))
    const unsubscribe = window.otium.onTour(setTour)
    return () => {
      live = false
      unsubscribe()
    }
  }, [])

  return tour
}
