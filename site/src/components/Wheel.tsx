import { memo, useId } from 'react'
import type { StyleId } from '../data'

// Original illustration of a 13" chrome wire wheel on a whitewall tire (asset G01).
// Lit like late-afternoon Arizona light: chrome picks up sky blue above and a warm sunset glow below.
const C = 200
const rad = (d: number) => (d * Math.PI) / 180
const pt = (r: number, a: number) => [C + r * Math.cos(a), C + r * Math.sin(a)] as const
const f = (n: number) => n.toFixed(2)

function shade(hex: string, amt: number) {
  // amt -1..1: darken (negative) or lighten (positive)
  const n = parseInt(hex.slice(1), 16)
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt))
  return `rgb(${ch.join(',')})`
}

// Tread blocks
const treadBlocks = Array.from({ length: 60 }, (_, i) => {
  const a = rad(i * 6)
  const [x1, y1] = pt(180.5, a)
  const [x2, y2] = pt(193, a + 0.02)
  return `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`
})

// Three spoke layers, laced tangentially from the hub flange to the rim, like a 100-spoke wire wheel.
function lace(n: number, from: number, to: number, twist: number, phase: number) {
  return Array.from({ length: n }, (_, i) => {
    const a = rad((i * 360) / n + phase)
    const dir = i % 2 ? 1 : -1
    const [x1, y1] = pt(from, a)
    const [x2, y2] = pt(to, a + dir * twist)
    return { d: `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`, end: [x2, y2] as const }
  })
}
const back = lace(48, 30, 101, 0.62, 3.75)
const mid = lace(36, 33, 101, 0.48, 0)
const front = lace(24, 36, 101, 0.34, 7.5)
const flangeHoles = Array.from({ length: 24 }, (_, i) => pt(32, rad(i * 15 + 7.5)))

type Props = {
  style: StyleId
  color: string
  colorName: string
  /** extra rotation in degrees (rolls the tire and wheel, not the light) */
  rotation?: number
  /** crop to a region of the 400×400 drawing, e.g. for macro close-ups */
  viewBox?: string
  decorative?: boolean
  className?: string
}

function WheelArt({ style, color, colorName, rotation = 0, viewBox = '0 0 400 400', decorative, className = '' }: Props) {
  const uid = useId().replace(/:/g, '')
  const id = (k: string) => `${k}-${uid}`
  const url = (k: string) => `url(#${id(k)})`

  // Sidewall bands (radii) for each style
  const white = style === 'enlarged' ? [133, 167] : style === 'solid' ? [133, 150] : [133, 152]
  const band = style === 'stripe' ? [152, 159] : style === 'solid' ? [150, 165] : null
  const ringGrad = (k: string, r1: number, r2: number, inner: string, mid: string, outer: string) => (
    <radialGradient id={id(k)} gradientUnits="userSpaceOnUse" cx={C} cy={C} r={r2}>
      <stop offset={r1 / r2} stopColor={inner} />
      <stop offset={(r1 / r2 + 1) / 2} stopColor={mid} />
      <stop offset={1} stopColor={outer} />
    </radialGradient>
  )
  const ring = (r1: number, r2: number, paint: string, cls = '') => (
    <circle cx={C} cy={C} r={(r1 + r2) / 2} fill="none" stroke={paint} strokeWidth={r2 - r1} className={cls} />
  )

  const label =
    style === 'enlarged'
      ? 'Illustration of a chrome wire wheel on a tire with an enlarged whitewall'
      : `Illustration of a chrome wire wheel on a tire with a ${style === 'stripe' ? 'whitewall and ' : ''}${colorName.toLowerCase()} ${style === 'stripe' ? 'stripe' : 'band around the whitewall'}`

  return (
    <svg
      viewBox={viewBox}
      className={`wheel-svg ${className}`}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label })}
    >
      <defs>
        {/* chrome: sky above, dark ground band, warm sunset kick, bright sky again */}
        <linearGradient id={id('chrome')} gradientUnits="userSpaceOnUse" x1="70" y1="40" x2="330" y2="360">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".16" stopColor="#cfd6df" />
          <stop offset=".3" stopColor="#5b6372" />
          <stop offset=".38" stopColor="#262a33" />
          <stop offset=".47" stopColor="#dfe5ec" />
          <stop offset=".58" stopColor="#ffd8a3" />
          <stop offset=".66" stopColor="#c58a5a" />
          <stop offset=".78" stopColor="#f6f8fb" />
          <stop offset=".9" stopColor="#8a93a1" />
          <stop offset="1" stopColor="#e9eef3" />
        </linearGradient>
        <linearGradient id={id('chromeSoft')} gradientUnits="userSpaceOnUse" x1="120" y1="110" x2="280" y2="300">
          <stop offset="0" stopColor="#f7f9fb" />
          <stop offset=".45" stopColor="#8d96a3" />
          <stop offset=".6" stopColor="#ffe2bd" />
          <stop offset="1" stopColor="#59606c" />
        </linearGradient>
        <linearGradient id={id('spoke')} gradientUnits="userSpaceOnUse" x1="100" y1="100" x2="300" y2="300">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#aab2bd" />
          <stop offset=".75" stopColor="#ffe0b8" />
          <stop offset="1" stopColor="#dfe4ea" />
        </linearGradient>
        <radialGradient id={id('barrel')} gradientUnits="userSpaceOnUse" cx={C} cy={C} r="110">
          <stop offset="0" stopColor="#0c0d10" />
          <stop offset=".75" stopColor="#1d2026" />
          <stop offset=".93" stopColor="#3a3f48" />
          <stop offset="1" stopColor="#0b0c0f" />
        </radialGradient>
        <radialGradient id={id('hub')} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#d3d9e0" />
          <stop offset=".7" stopColor="#6c7480" />
          <stop offset="1" stopColor="#ffd6a0" />
        </radialGradient>
        <linearGradient id={id('ear')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#c3cad3" />
          <stop offset=".62" stopColor="#4c535e" />
          <stop offset=".8" stopColor="#b8a089" />
          <stop offset="1" stopColor="#eef1f4" />
        </linearGradient>
        <radialGradient id={id('emblem')} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor={shade(color, 0.55)} />
          <stop offset=".55" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.45)} />
        </radialGradient>
        {ringGrad('sidewall', 124, 180, '#1a1a1e', '#141417', '#0e0e10')}
        {ringGrad('tread', 178, 194, '#18181b', '#202024', '#0b0b0d')}
        {ringGrad('white', white[0], white[1], '#d9d9d3', '#fdfdfb', '#e4e4de')}
        {band && ringGrad('band', band[0], band[1], shade(color, -0.25), shade(color, 0.12), shade(color, -0.3))}
        {/* light falling from the upper left across the whole tire (does not rotate) */}
        <linearGradient id={id('light')} gradientUnits="userSpaceOnUse" x1="60" y1="40" x2="340" y2="370">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".16" />
          <stop offset=".45" stopColor="#ffffff" stopOpacity="0" />
          <stop offset=".8" stopColor="#000000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000000" stopOpacity=".45" />
        </linearGradient>
        <radialGradient id={id('warm')} gradientUnits="userSpaceOnUse" cx="300" cy="360" r="200">
          <stop offset="0" stopColor="#ff9a4a" stopOpacity=".22" />
          <stop offset="1" stopColor="#ff9a4a" stopOpacity="0" />
        </radialGradient>
        <filter id={id('soft')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <path id={id('letterPath')} d={`M ${C - 172} ${C} A 172 172 0 1 1 ${C + 172} ${C} A 172 172 0 1 1 ${C - 172} ${C}`} />
      </defs>

      <g className="wheel-roll">
        <g className="wheel-spin" style={{ transform: `rotate(${rotation}deg)` }}>
          {/* tire */}
          {ring(178, 194, url('tread'))}
          {treadBlocks.map((d, i) => (
            <path key={i} d={d} stroke="#050506" strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />
          ))}
          <circle cx={C} cy={C} r={178.5} fill="none" stroke="#2b2b30" strokeWidth={1} />
          {ring(124, 178, url('sidewall'))}
          {/* molded sidewall lettering: dark letters with a thin lit edge */}
          <text fontFamily="var(--font-display)" fontWeight={800} fontSize="8.5" letterSpacing="2.2" fill="#232328" stroke="#3a3a41" strokeWidth={0.35}>
            <textPath href={`#${id('letterPath')}`} startOffset="2%">155/80R13 RADIAL TUBELESS</textPath>
          </text>
          <text fontFamily="var(--font-display)" fontWeight={800} fontSize="8.5" letterSpacing="2.2" fill="#232328" stroke="#3a3a41" strokeWidth={0.35}>
            <textPath href={`#${id('letterPath')}`} startOffset="52%">155/80R13 RADIAL TUBELESS</textPath>
          </text>
          {ring(white[0], white[1], url('white'))}
          {band && ring(band[0], band[1], url('band'), 'ring')}
          {/* clean-cut seams */}
          <circle cx={C} cy={C} r={white[0]} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={0.8} />
          <circle cx={C} cy={C} r={band ? band[1] : white[1]} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={0.8} />
          {band && <circle cx={C} cy={C} r={band[0]} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={0.6} />}

          {/* rim lip, barrel and dish */}
          {ring(110, 124, url('chrome'))}
          <circle cx={C} cy={C} r={122.6} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={0.8} />
          <circle cx={C} cy={C} r={110} fill={url('barrel')} />
          {ring(101, 106, url('chromeSoft'))}
          <circle cx={C} cy={C} r={101} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={1} />

          {/* spokes, back to front */}
          {back.map((s, i) => (
            <path key={`b${i}`} d={s.d} stroke="#5d6470" strokeWidth={0.9} />
          ))}
          {mid.map((s, i) => (
            <path key={`m${i}`} d={s.d} stroke={url('spoke')} strokeWidth={1.05} opacity={0.9} />
          ))}
          {front.map((s, i) => (
            <path key={`f${i}`} d={s.d} stroke="#f4f6f9" strokeWidth={1.15} />
          ))}
          {[...back, ...mid, ...front].map((s, i) => (
            <circle key={`n${i}`} cx={f(s.end[0])} cy={f(s.end[1])} r={1.15} fill="#c9cfd7" />
          ))}

          {/* hub flange */}
          <circle cx={C} cy={C} r={38} fill={url('hub')} stroke="#4a515b" strokeWidth={0.8} />
          {flangeHoles.map(([x, y], i) => (
            <circle key={i} cx={f(x)} cy={f(y)} r={1.3} fill="#2a2e35" />
          ))}
          {/* two-ear knock-off */}
          <path d="M148 193 C170 183 230 183 252 193 L256 200 L252 207 C230 217 170 217 148 207 L144 200 Z" fill={url('ear')} stroke="#3f454e" strokeWidth={0.8} />
          <path d="M150 196 C172 188 228 188 250 196" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={0.8} />
          <circle cx={C} cy={C} r={17} fill={url('hub')} stroke="#3f454e" strokeWidth={0.8} />
          <circle cx={C} cy={C} r={11.5} fill={style === 'enlarged' ? url('hub') : url('emblem')} stroke="#2c3038" strokeWidth={0.8} className="ring" />
          <ellipse cx={196} cy={195.5} rx={4.5} ry={2.4} fill="#fff" opacity={0.7} />
        </g>
      </g>

      {/* lighting that stays put while the wheel rolls */}
      <circle cx={C} cy={C} r={194} fill={url('light')} pointerEvents="none" />
      <circle cx={C} cy={C} r={194} fill={url('warm')} pointerEvents="none" />
      <ellipse cx={128} cy={98} rx={58} ry={18} transform="rotate(-38 128 98)" fill="#fff" opacity={0.1} filter={url('soft')} pointerEvents="none" />
    </svg>
  )
}

export const Wheel = memo(WheelArt)
