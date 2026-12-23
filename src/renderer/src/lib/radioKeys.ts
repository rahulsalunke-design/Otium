import type { KeyboardEvent } from 'react'

// Why: from the accessibility pass. These groups are drawn as custom buttons, which don't get
// arrow keys for free, and tabbing through 21 icons one by one would be tiring.
/**
 * Arrow-key moves for a group of role="radio" buttons (the List/Glance switch,
 * the theme swatches, the icon grid), like a native set of radio buttons:
 * Tab reaches the group once (only the chosen option has tabIndex 0), then
 * the arrow keys move the choice, Home and End jump to the first and last.
 *
 * In a grid that wraps onto several rows, Up and Down move a whole row.
 * Put it on the element with role="radiogroup".
 */
export function radioKeyDown(e: KeyboardEvent<HTMLElement>): void {
  const radios = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')]
  const n = radios.length
  const i = radios.indexOf(document.activeElement as HTMLElement)
  if (i < 0 || n === 0) return

  // Why: measured from the screen instead of written down, so it stays right if a grid's
  // columns change.
  // How many options sit on the first row (all of them if there's one row).
  const top = radios[0].offsetTop
  const perRow = Math.max(1, radios.filter((r) => r.offsetTop === top).length)
  const rowStep = perRow < n ? perRow : 1

  let next: number
  switch (e.key) {
    case 'ArrowRight':
      next = (i + 1) % n
      break
    case 'ArrowLeft':
      next = (i - 1 + n) % n
      break
    case 'ArrowDown':
      next = i + rowStep < n ? i + rowStep : rowStep === 1 ? 0 : i
      break
    case 'ArrowUp':
      next = i - rowStep >= 0 ? i - rowStep : rowStep === 1 ? n - 1 : i
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = n - 1
      break
    default:
      return
  }
  e.preventDefault()
  if (next === i) return
  radios[next].focus()
  radios[next].click()
}
