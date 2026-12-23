import type { ReactElement } from 'react'
import type { PetId } from '@shared/types'

// Why: drawn in code instead of as image files, so each part can move by itself and the pet
// looks sharp both small (the picker) and large (the corner).
/**
 * Otium's break pets, drawn as simple shapes so they stay crisp at any size.
 * Soft colours, dot eyes with a highlight and blushing cheeks, so they read
 * as friendly rather than childish.
 *
 * Parts that move have their own class (eyes, ears, flippers…), and with
 * `animated` each pet comes alive in its own way (see "Break pet" in
 * styles.css): they all blink, the cat flicks an ear, the puppy wags its ears,
 * the bunny wiggles its nose, the owl tilts its head, the penguin waddles,
 * Pebble squishes, Sprout's leaves sway and Puff drifts off to sleep.
 */
const INK = '#2b2b2b'
const BLUSH = '#f6c2c4'

// Why: shared eyes, cheeks and smile make eight different pets look like one family.
function Eyes({ y, x1, x2, r = 3 }: { y: number; x1: number; x2: number; r?: number }) {
  return (
    <g className="pet-eyes">
      <circle cx={x1} cy={y} r={r} fill={INK} />
      <circle cx={x2} cy={y} r={r} fill={INK} />
      <circle cx={x1 + r * 0.38} cy={y - r * 0.38} r={r * 0.34} fill="#fff" />
      <circle cx={x2 + r * 0.38} cy={y - r * 0.38} r={r * 0.34} fill="#fff" />
    </g>
  )
}

function Cheeks({ y, x1, x2, r = 2.8 }: { y: number; x1: number; x2: number; r?: number }) {
  return (
    <>
      <circle cx={x1} cy={y} r={r} fill={BLUSH} opacity={0.7} />
      <circle cx={x2} cy={y} r={r} fill={BLUSH} opacity={0.7} />
    </>
  )
}

const smile = (x: number, y: number, w = 4) => (
  <path
    d={`M${x - w / 2} ${y} q${w / 2} ${w * 0.4} ${w} 0`}
    stroke={INK}
    strokeWidth={1.3}
    fill="none"
    strokeLinecap="round"
  />
)

const ART: Record<Exclude<PetId, 'none'>, ReactElement> = {
  mochi: (
    <g className="pet-body">
      <ellipse cx="32" cy="53" rx="13" ry="6" fill="#f2d2ae" />
      <g className="pet-ear-l">
        <path d="M13 24 L17 7 L29 17Z" fill="#f2d2ae" />
        <path d="M16 20 L18 11 L24 17Z" fill="#f4a9a6" />
      </g>
      <g className="pet-ear-r">
        <path d="M51 24 L47 7 L35 17Z" fill="#f2d2ae" />
        <path d="M48 20 L46 11 L40 17Z" fill="#f4a9a6" />
      </g>
      <ellipse cx="32" cy="34" rx="21" ry="17" fill="#f2d2ae" />
      <Eyes y={33} x1={24} x2={40} r={3.2} />
      <path d="M30.5 38 h3 l-1.5 1.8z" fill="#e08b88" />
      <path d="M28 41 q2 2 4 0 q2 2 4 0" stroke={INK} strokeWidth={1.3} fill="none" strokeLinecap="round" />
      <Cheeks y={39} x1={18} x2={46} r={3} />
    </g>
  ),
  biscuit: (
    <g className="pet-body">
      <g className="pet-tail">
        <path d="M44 52 q8 -2 9 -9" stroke="#a86f3c" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      <ellipse cx="32" cy="53" rx="13" ry="6" fill="#e8c08f" />
      <ellipse cx="32" cy="32" rx="20" ry="18" fill="#e8c08f" />
      <g className="pet-ear-l">
        <ellipse cx="13" cy="31" rx="6" ry="12" fill="#a86f3c" transform="rotate(14 13 31)" />
      </g>
      <g className="pet-ear-r">
        <ellipse cx="51" cy="31" rx="6" ry="12" fill="#a86f3c" transform="rotate(-14 51 31)" />
      </g>
      <ellipse cx="32" cy="40" rx="9" ry="6.5" fill="#fbeedd" />
      <Eyes y={30} x1={25} x2={39} r={3.2} />
      <ellipse cx="32" cy="37" rx="3" ry="2.1" fill={INK} />
      {smile(32, 41, 6)}
      <path className="pet-tongue" d="M30.5 42 h3 v2.5 a1.5 1.5 0 0 1-3 0z" fill="#f08a8a" />
    </g>
  ),
  clover: (
    <g className="pet-body">
      <ellipse cx="32" cy="54" rx="13" ry="5.5" fill="#fff" stroke="#e2dcd6" />
      <g className="pet-ear-l">
        <ellipse cx="24" cy="14" rx="5" ry="13" fill="#fff" stroke="#e2dcd6" />
        <ellipse cx="24" cy="15" rx="2.3" ry="9" fill={BLUSH} />
      </g>
      <g className="pet-ear-r">
        <ellipse cx="40" cy="14" rx="5" ry="13" fill="#fff" stroke="#e2dcd6" />
        <ellipse cx="40" cy="15" rx="2.3" ry="9" fill={BLUSH} />
      </g>
      <ellipse cx="32" cy="38" rx="18" ry="15.5" fill="#fff" stroke="#e2dcd6" />
      <Eyes y={37} x1={26} x2={38} />
      <ellipse className="pet-nose" cx="32" cy="41.5" rx="1.8" ry="1.3" fill="#ee9aa0" />
      {smile(32, 43.5)}
      <Cheeks y={42} x1={20} x2={44} />
    </g>
  ),
  hoot: (
    <g className="pet-body">
      <g className="pet-head">
        <path d="M14 18 L18 8 L24 15Z M50 18 L46 8 L40 15Z" fill="#9c7253" />
        <ellipse cx="32" cy="35" rx="20" ry="22" fill="#b08463" />
        <ellipse cx="32" cy="45" rx="12" ry="11" fill="#ecd8bf" />
        <circle cx="24" cy="29" r="8" fill="#fff" />
        <circle cx="40" cy="29" r="8" fill="#fff" />
        <Eyes y={29.5} x1={24.5} x2={39.5} r={4.2} />
        <path d="M29.5 36 h5 l-2.5 4z" fill="#f0a14a" />
      </g>
      <path d="M26 56 v2 M29 56 v2 M35 56 v2 M38 56 v2" stroke="#f0a14a" strokeWidth={2} strokeLinecap="round" />
    </g>
  ),
  pip: (
    <g className="pet-body">
      <g className="pet-flipper-l">
        <ellipse cx="13" cy="40" rx="4" ry="10" fill="#33475b" transform="rotate(20 13 40)" />
      </g>
      <g className="pet-flipper-r">
        <ellipse cx="51" cy="40" rx="4" ry="10" fill="#33475b" transform="rotate(-20 51 40)" />
      </g>
      <ellipse cx="32" cy="36" rx="18" ry="22" fill="#33475b" />
      <ellipse cx="32" cy="42" rx="12.5" ry="15" fill="#fff" />
      <ellipse cx="32" cy="29" rx="12" ry="9" fill="#fff" />
      <Eyes y={28} x1={27} x2={37} r={2.8} />
      <ellipse cx="32" cy="32.5" rx="3.2" ry="2" fill="#f0a14a" />
      <Cheeks y={33} x1={23} x2={41} r={2.4} />
      <ellipse cx="26" cy="57.5" rx="4" ry="1.8" fill="#f0a14a" />
      <ellipse cx="38" cy="57.5" rx="4" ry="1.8" fill="#f0a14a" />
    </g>
  ),
  pebble: (
    <g className="pet-body">
      <ellipse cx="32" cy="38" rx="24" ry="19" fill="#7fb09f" />
      <ellipse cx="25" cy="29" rx="6" ry="3" fill="#fff" opacity={0.25} />
      <Eyes y={35} x1={24} x2={40} r={3} />
      <Cheeks y={41} x1={18} x2={46} r={3.2} />
      <path d="M28 43 q4 3 8 0" stroke="#1d2b26" strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </g>
  ),
  sprout: (
    <g className="pet-body">
      <g className="pet-leaves">
        <path d="M32 32 C32 21 25 15 16 15 C16 24 23 30 32 32Z" fill="#7fb09f" />
        <path d="M32 32 C32 23 38 17 47 17 C47 25 41 31 32 32Z" fill="#5f9583" />
      </g>
      <path d="M18 34 h28 l-3.5 20 a3.5 3.5 0 0 1-3.5 3 h-14 a3.5 3.5 0 0 1-3.5-3z" fill="#c98b62" />
      <rect x="16" y="31" width="32" height="7" rx="2.5" fill="#b57a54" />
      <Eyes y={45} x1={26} x2={38} r={2.5} />
      <path d="M29 49.5 q3 2.2 6 0" stroke="#3a2418" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <Cheeks y={48} x1={22} x2={42} r={2.2} />
    </g>
  ),
  puff: (
    <g className="pet-body">
      <g fill="#fff" stroke="#cfd6dc" strokeWidth={1.3}>
        <circle cx="20" cy="38" r="11" />
        <circle cx="33" cy="30" r="14" />
        <circle cx="45" cy="39" r="10" />
        <rect x="15" y="36" width="34" height="13" rx="6.5" />
      </g>
      <rect x="16.5" y="37" width="31" height="11" fill="#fff" />
      <path
        d="M24 38 q2.8 2.2 5.6 0 M35 38 q2.8 2.2 5.6 0"
        stroke="#4a5560"
        strokeWidth={1.6}
        fill="none"
        strokeLinecap="round"
      />
      <Cheeks y={43} x1={22} x2={43} r={2.5} />
      <text className="pet-z pet-z1" x="50" y="22" fontSize="8" fontWeight="700" fill="#9aa6b2">
        z
      </text>
      <text className="pet-z pet-z2" x="55" y="15" fontSize="6" fontWeight="700" fill="#9aa6b2">
        z
      </text>
    </g>
  )
}

// Why: movement is optional, so the Appearance grid isn't eight pets wriggling at once; only
// the chosen one moves.
export function PetArt({ pet, size = 64, animated = false }: { pet: PetId; size?: number; animated?: boolean }) {
  if (pet === 'none') return null
  return (
    <svg
      className={`pet-art pet-${pet} ${animated ? 'is-alive' : ''}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      overflow="visible"
      aria-hidden="true"
    >
      <ellipse className="pet-shadow" cx="32" cy="60.5" rx="16" ry="2.5" fill="#000" opacity={0.1} />
      {ART[pet]}
    </svg>
  )
}
