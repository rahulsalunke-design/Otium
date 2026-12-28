import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { TOUR_FOCUS_STEP, TOUR_LAST_STEP } from '@shared/types'
import { TourDots } from './TourSection'

const act = window.otium.tourAct
/** Space between the button and the edge of its ring. */
const PAD = 4

interface Spot {
  left: number
  top: number
  width: number
  height: number
}

// Why: reading about a moon and three dots, then hunting for them, is extra work. Dimming
// everything but the real button shows which one is meant. One button per step, because two at
// once split attention.
/** The last two tutorial steps: a spotlight on a real header button, with a short note under it. */
export function TourSpotlight({ step }: { step: number }) {
  const focusStep = step === TOUR_FOCUS_STEP
  const [spot, setSpot] = useState<Spot | null>(null)
  const layerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Why: measured from the button itself, so the ring stays right if the header changes.
  useLayoutEffect(() => {
    const layer = layerRef.current
    const target = layer?.parentElement?.querySelector(focusStep ? '.focus-pill' : '.more-wrap > button')
    if (!layer || !target) return
    const t = target.getBoundingClientRect()
    const p = layer.getBoundingClientRect()
    setSpot({ left: t.left - p.left - PAD, top: t.top - p.top - PAD, width: t.width + PAD * 2, height: t.height + PAD * 2 })
  }, [focusStep])

  useEffect(() => titleRef.current?.focus(), [step, spot === null])

  return (
    // Covers the whole panel, so nothing underneath can be clicked by accident.
    <div className="spot-layer" ref={layerRef}>
      {spot && (
        <>
          <div className="spot-hole" style={spot} aria-hidden="true" />
          <div className="spot-mark" role="dialog" aria-labelledby="spot-title" aria-describedby="spot-body" style={{ top: spot.top + spot.height + 10 }}>
            <span className="spot-arrow" style={{ left: spot.left + spot.width / 2 - 18 }} aria-hidden="true" />
            <div className="spot-top">
              <h2 className="tour-title" id="spot-title" ref={titleRef} tabIndex={-1}>
                {focusStep ? 'Focus' : 'Everything else'}
              </h2>
              {focusStep && (
                <button type="button" className="text-button muted tour-skip" onClick={() => act('skip')}>
                  Skip
                </button>
              )}
            </div>
            <p className="tour-body" id="spot-body">
              {focusStep
                ? 'Pauses every timer, for a meeting or deep work. They start fresh when it ends.'
                : 'Add reminders, change settings, or open this tutorial again from How to use.'}
            </p>
            <div className="tour-foot">
              <TourDots step={step} />
              <span className="tour-actions">
                <button type="button" className="button" onClick={() => act('back')}>
                  Back
                </button>
                <button type="button" className="button primary" onClick={() => act('next')}>
                  {step === TOUR_LAST_STEP ? 'Done' : 'Next'}
                </button>
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
