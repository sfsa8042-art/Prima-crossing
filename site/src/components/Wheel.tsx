import { memo, useId } from 'react'
import type { StyleId } from '../data'

// Original illustration of a 13" wire wheel with whitewall (asset G01).
const C = 200
const pt = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`

function Ring({ r1, r2, color }: { r1: number; r2: number; color: string }) {
  return <circle cx={C} cy={C} r={(r1 + r2) / 2} fill="none" stroke={color} strokeWidth={r2 - r1} className="ring" />
}

const tread = Array.from({ length: 64 }, (_, i) => (i * 2 * Math.PI) / 64)
// Two lacing layers: spokes leave the hub flange tangentially and cross on the way to the rim.
const spokes = Array.from({ length: 96 }, (_, i) => {
  const a = (i * 2 * Math.PI) / 96
  const dir = i % 2 ? 1 : -1
  return { d: `M${pt(31, a)} L${pt(107, a + dir * 0.5)}`, back: i % 4 < 2 }
})

function WheelArt({ style, color, colorName }: { style: StyleId; color: string; colorName: string }) {
  const uid = useId().replace(/:/g, '')
  const chrome = `url(#chrome-${uid})`
  const label =
    style === 'enlarged'
      ? 'Illustration of a chrome wire wheel on a tire with an enlarged whitewall'
      : `Illustration of a chrome wire wheel on a tire with a ${style === 'stripe' ? 'whitewall and ' : ''}${colorName.toLowerCase()} ${style === 'stripe' ? 'stripe' : 'band around the whitewall'}`
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={label} className="wheel-svg">
      <defs>
        <radialGradient id={`chrome-${uid}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#c9ccd2" />
          <stop offset=".8" stopColor="#7d828b" />
          <stop offset="1" stopColor="#e6e8eb" />
        </radialGradient>
        <linearGradient id={`spoke-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#9aa0a8" />
        </linearGradient>
      </defs>
      <g className="wheel-roll">
        {/* tread */}
        <Ring r1={174} r2={194} color="#1d1d21" />
        {tread.map((a, i) => (
          <path key={i} d={`M${pt(176, a)} L${pt(193, a + 0.03)}`} stroke="#2e2e34" strokeWidth={4} />
        ))}
        {/* sidewall */}
        <Ring r1={124} r2={174} color="#17171A" />
        {style === 'stripe' && (
          <>
            <Ring r1={133} r2={152} color="#F6F6F3" />
            <Ring r1={152} r2={159} color={color} />
          </>
        )}
        {style === 'solid' && (
          <>
            <Ring r1={133} r2={150} color="#F6F6F3" />
            <Ring r1={150} r2={165} color={color} />
          </>
        )}
        {style === 'enlarged' && <Ring r1={133} r2={167} color="#F6F6F3" />}
        {/* clean-cut seams keep a white stripe readable against the whitewall (audit K-01) */}
        {style !== 'enlarged' && <circle cx={C} cy={C} r={style === 'stripe' ? 152 : 150} fill="none" stroke="#17171A" strokeOpacity={0.35} strokeWidth={0.8} />}
        {/* rim lip + barrel */}
        <Ring r1={110} r2={124} color={chrome} />
        <circle cx={C} cy={C} r={110} fill="#24252a" />
        <circle cx={C} cy={C} r={104} fill="none" stroke="#3a3c43" strokeWidth={3} />
        {spokes.filter((s) => s.back).map((s, i) => (
          <path key={`b${i}`} d={s.d} stroke="#8d939c" strokeWidth={0.9} />
        ))}
        {spokes.filter((s) => !s.back).map((s, i) => (
          <path key={`f${i}`} d={s.d} stroke={`url(#spoke-${uid})`} strokeWidth={1.1} />
        ))}
        {/* hub + two-ear knock-off */}
        <circle cx={C} cy={C} r={34} fill={chrome} stroke="#6b7079" />
        <path d="M152 191 Q200 182 248 191 L248 209 Q200 218 152 209 Z" fill={chrome} stroke="#5d626b" />
        <circle cx={C} cy={C} r={14} fill={style === 'enlarged' ? '#B9BDC4' : color} stroke="#5d626b" strokeWidth={2} className="ring" />
      </g>
    </svg>
  )
}

export const Wheel = memo(WheelArt)
