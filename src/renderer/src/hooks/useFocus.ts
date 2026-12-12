import { useEffect, useState } from 'react'
import type { FocusState } from '@shared/types'

/** Whether focus mode is on (kept in step with the engine). */
export function useFocus(): FocusState {
  const [focus, setFocus] = useState<FocusState>({ active: false, endsAt: null })

  useEffect(() => {
    let live = true
    window.otium.getFocus().then((f) => live && setFocus(f))
    const unsubscribe = window.otium.onFocus(setFocus)
    return () => {
      live = false
      unsubscribe()
    }
  }, [])

  return focus
}
