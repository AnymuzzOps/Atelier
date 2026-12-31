import { useId } from 'react'
import type { Texture as TextureKind } from '../data/types'

type Props = { type: TextureKind; color: string; label?: string; className?: string; zoom?: boolean }
type RGB = { r: number; g: number; b: number }

function parseColor(value: string): RGB {
  const hex = /^#[0-9a-f]{6}$/i.test(value) ? value.slice(1) : 'D9A7A7'
  return { r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16) }
}

function tone(base: RGB, amount: number): string {
  const target = amount > 0 ? 255 : 0
  const f = Math.min(1, Math.abs(amount))
  const blend = (n: number) => Math.round(n + (target - n) * f)
  return `rgb(${blend(base.r)}, ${blend(base.g)}, ${blend(base.b)})`
}

type Swatches = { light: string; shadow: string; shine: string; deep: string; base: string }
function pattern(type: TextureKind, c: Swatches) {
  const { light, shadow, shine, deep, base } = c
  switch (type) {
    case 'cotton':
      return { w: 12, h: 12, nodes: <>
        <path d="M0 1h12M0 7h12" stroke={shadow} strokeWidth="2.4" opacity=".67"/>
        <path d="M1 0v12M7 0v12" stroke={light} strokeWidth="2.6"/>
        <path d="M0 1h4M6 7h4M1 5v5M7 -1v5" stroke={base} strokeWidth="2.8"/>
        <path d="M1 0v3M7 6v3M0 5h3M6 11h3" stroke={shine} strokeWidth=".6" opacity=".85"/>
      </> }
    case 'linen':
      return { w: 31, h: 29, nodes: <>
        <path d="M0 1h31M0 8h31M0 17h31M0 24h31" stroke={shadow} strokeWidth="2.4" opacity=".72"/>
        <path d="M1 0v29M10 0v29M16 0v29M25 0v29" stroke={light} strokeWidth="3"/>
        <path d="M0 6c9 2 22-1 31 1M0 21c12-2 20 2 31 0" stroke={deep} strokeWidth=".8" opacity=".45" fill="none"/>
        <path d="M4 0v14M13 13v16M22 4v15M30 0v8" stroke={shine} strokeWidth=".8" opacity=".7"/>
        <path d="M8 0h5M15 17h9M24 24h5M0 1h5" stroke={base} strokeWidth="4"/>
      </> }
    case 'silk':
      return { w: 58, h: 20, nodes: <>
        <path d="M0 0h58M0 4h58M0 8h58M0 12h58M0 16h58" stroke={shine} strokeWidth=".65" opacity=".64"/>
        <path d="M0 2h58M0 6h58M0 10h58M0 14h58M0 18h58" stroke={shadow} strokeWidth=".7" opacity=".35"/>
        <path d="M0 5q15 -1 29 0t29 0M0 15q12 -1 29 0t29 0" fill="none" stroke={light} strokeWidth=".8" opacity=".7"/>
      </> }
    case 'wool':
      return { w: 35, h: 29, nodes: <>
        <path d="M0 13q7 -9 14 1t15 0M5 0q3 8 10 5t13 0M2 28q4 -8 13 -3t14 -3" stroke={shadow} strokeWidth="4" fill="none" opacity=".7"/>
        <path d="M0 11q8 -7 14 1t15 0M5 0q3 7 10 4t13 0M2 26q4 -7 13 -2t14 -3" stroke={light} strokeWidth="2.8" fill="none"/>
        <path d="M3 9l-2 -7M9 18l5 6M22 13l4 -9M32 19l-3 8M18 6l1 -4M5 22l-3 3" stroke={shine} strokeWidth=".9" opacity=".75"/>
      </> }
    case 'coarse':
      return { w: 21, h: 21, nodes: <>
        <path d="M0 3h21M0 13h21" stroke={deep} strokeWidth="6"/>
        <path d="M3 0v21M13 0v21" stroke={light} strokeWidth="6"/>
        <path d="M1 3h5M11 13h5" stroke={shadow} strokeWidth="6"/>
        <path d="M1 0v21M5 0v21M11 0v21M15 0v21M0 1h21M0 11h21" stroke={shine} strokeWidth=".8" opacity=".46"/>
        <path d="M0 5h21M0 15h21" stroke={deep} strokeWidth=".6" opacity=".5"/>
      </> }
    case 'smooth':
      return { w: 8, h: 8, nodes: <>
        <path d="M0 1h8M0 5h8" stroke={light} strokeWidth=".45" opacity=".75"/>
        <path d="M1 0v8M5 0v8" stroke={shadow} strokeWidth=".4" opacity=".38"/>
        <path d="M1 1l2 2M5 5l2 2" stroke={shine} strokeWidth=".4" opacity=".35"/>
      </> }
    case 'satin':
      return { w: 35, h: 20, nodes: <>
        <path d="M-20 0L20 40M-10 -10L30 30M0 -20L40 20M10 -10L50 30M20 -20L60 20" stroke={light} strokeWidth="1.2" opacity=".56"/>
        <path d="M0 2h35M0 6h35M0 10h35M0 14h35M0 18h35" stroke={shine} strokeWidth=".8" opacity=".52"/>
        <path d="M0 3h35M0 11h35M0 19h35" stroke={shadow} strokeWidth=".45" opacity=".46"/>
        <path d="M0 0v2M7 4v2M14 8v2M21 12v2M28 16v2" stroke={deep} strokeWidth=".9" opacity=".55"/>
      </> }
    case 'chiffon':
      return { w: 18, h: 16, nodes: <>
        <path d="M0 3q4 -1 9 0t9 0M0 11q5 1 9 0t9 0" stroke={light} strokeWidth="1" opacity=".7" fill="none"/>
        <path d="M2 0q2 5 0 8t0 8M11 0q-2 5 0 8t0 8" stroke={shadow} strokeWidth="1.15" opacity=".6" fill="none"/>
        <path d="M0 7h18M6 0v16M15 0v16" stroke={shine} strokeWidth=".38" opacity=".5"/>
      </> }
    case 'organza':
      return { w: 15, h: 15, nodes: <>
        <path d="M0 0h15M0 7.5h15M0 0v15M7.5 0v15" stroke={deep} strokeWidth="1.05" opacity=".68"/>
        <path d="M0 1.4h15M0 8.9h15M1.4 0v15M8.9 0v15" stroke={shine} strokeWidth=".85" opacity=".82"/>
        <path d="M3 3h2M10.5 10.5h2" stroke={light} strokeWidth=".8" opacity=".56"/>
      </> }
    case 'tulle':
      return { w: 24, h: 20.8, nodes: <>
        <path d="M0 0L12 6.9 24 0M0 13.9L12 6.9 24 13.9M0 13.9v6.9M24 13.9v6.9M12 6.9v6.9M0 20.8l12 -6.9 12 6.9" stroke={deep} strokeWidth="1.7" fill="none" opacity=".7"/>
        <path d="M0 .4l12 7 12 -7M0 14.3l12 -6.9 12 6.9M.3 15v5.8M12.3 7.3v6.9M0 20.8l12 -6.5 12 6.5" stroke={shine} strokeWidth=".7" fill="none" opacity=".8"/>
      </> }
    case 'velvet':
      return { w: 29, h: 30, nodes: <>
        <path d="M1 0v30M4 0v30M8 0v30M13 0v30M17 0v30M23 0v30M27 0v30" stroke={deep} strokeWidth="1.4" opacity=".48"/>
        <path d="M2 0l1 12-1 18M5 0v13l1 17M9 0l1 30M14 0v30M18 0l1 14-1 16M24 0v30M28 0v30" stroke={shine} strokeWidth="1.1" opacity=".62"/>
        <path d="M0 4h7M12 12h5M21 17h4M4 24h9" stroke={light} strokeWidth=".65" opacity=".35"/>
      </> }
    case 'corduroy':
      return { w: 18, h: 28, nodes: <>
        <path d="M0 0v28M17 0v28" stroke={deep} strokeWidth="2.8" opacity=".95"/>
        <path d="M5 0v28" stroke={light} strokeWidth="8" opacity=".8"/>
        <path d="M5 0v28" stroke={shine} strokeWidth="2.4" opacity=".74"/>
        <path d="M11 0v28" stroke={shadow} strokeWidth="4" opacity=".75"/>
        <path d="M3 0v28M8 0v28M0 5h16M0 19h16" stroke={deep} strokeWidth=".55" opacity=".4"/>
      </> }
    case 'knit':
      return { w: 16, h: 22, nodes: <>
        <path d="M-5 -4C5 4 5 12 8 18C11 12 11 4 21-4M-5 18C5 26 5 34 8 40C11 34 11 26 21 18" stroke={deep} strokeWidth="3.8" fill="none" opacity=".64"/>
        <path d="M-5 -5C4 3 5 11 8 17C11 11 12 3 21-5M-5 17C4 25 5 33 8 39C11 33 12 25 21 17" stroke={light} strokeWidth="2.9" fill="none"/>
        <path d="M0 0l4 8m12 -8l-4 8M5 12l3 5 3-5" stroke={shine} strokeWidth=".75" fill="none" opacity=".8"/>
      </> }
    case 'rib':
      return { w: 28, h: 22, nodes: <>
        <path d="M0 0v22M15 0v22M27 0v22" stroke={deep} strokeWidth="4.5" opacity=".82"/>
        <path d="M2 -3C6 6 5 11 7 18C11 8 8 2 14 -3M2 19C6 28 5 33 7 40C11 30 8 24 14 19" stroke={light} strokeWidth="3.1" fill="none"/>
        <path d="M19 -2q9 10 3 20q-2-14-4-16M19 20q9 10 3 20" stroke={shadow} strokeWidth="2.6" fill="none"/>
        <path d="M7 0v16M9 0v10" stroke={shine} strokeWidth=".7" opacity=".66"/>
      </> }
    case 'fleece':
      return { w: 31, h: 33, nodes: <>
        {[[3,5],[20,3],[12,12],[27,18],[3,24],[17,29],[29,32],[16,20]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={3+i%3} fill={i%2?light:shadow} opacity=".63"/><path d={`M${x-3} ${y+1}q3 -7 7 -2`} stroke={shine} strokeWidth="1.2" fill="none" opacity=".68"/></g>)}
        <path d="M0 17q5 -4 9 1M15 2q6 1 8 7M20 26l4 4" stroke={deep} strokeWidth=".8" opacity=".7" fill="none"/>
      </> }
    case 'denim':
      return { w: 24, h: 24, nodes: <>
        <path d="M-24 0L0 24M-16 0L8 24M-8 0L16 24M0 0L24 24M8 0L32 24M16 0L40 24M24 0L48 24" stroke={deep} strokeWidth="4.8" opacity=".8"/>
        <path d="M-22 0L2 24M-14 0L10 24M-6 0L18 24M2 0L26 24M10 0L34 24M18 0L42 24" stroke={light} strokeWidth="3" opacity=".91"/>
        <path d="M-21 0L3 24M-13 0L11 24M-5 0L19 24M3 0L27 24M11 0L35 24" stroke={shine} strokeWidth=".75" opacity=".8"/>
        <path d="M0 2h24M0 8h24M0 14h24M0 20h24" stroke={shine} strokeWidth=".55" opacity=".3"/>
      </> }
    case 'twill':
      return { w: 16, h: 16, nodes: <>
        <path d="M-16 16L16 -16M-8 24L24 -8M0 32L32 0" stroke={shadow} strokeWidth="4.6" opacity=".8"/>
        <path d="M-14 16L16 -14M-6 24L24 -6M2 32L32 2" stroke={light} strokeWidth="2.6"/>
        <path d="M-12 16L16 -12M-4 24L24 -4M4 32L32 4" stroke={shine} strokeWidth=".65" opacity=".8"/>
        <path d="M0 1h16M0 5h16M0 9h16M0 13h16" stroke={deep} strokeWidth=".45" opacity=".37"/>
      </> }
    case 'canvas':
      return { w: 16, h: 16, nodes: <>
        <path d="M0 3h16M0 11h16" stroke={deep} strokeWidth="4.3" opacity=".73"/>
        <path d="M3 0v16M11 0v16" stroke={light} strokeWidth="4.1"/>
        <path d="M0 3h6M8 11h6" stroke={base} strokeWidth="4.1"/>
        <path d="M2 0v16M4 0v16M10 0v16M12 0v16M0 2h16M0 10h16" stroke={shine} strokeWidth=".5" opacity=".6"/>
      </> }
    case 'lace':
      return { w: 42, h: 42, nodes: <>
        <path d="M0 21L21 0l21 21-21 21Z" stroke={deep} strokeWidth="1.2" fill="none" opacity=".7"/>
        <path d="M21 6c11 0 14 13 4 15c10 2 6 15-4 15c-11 0-14-13-4-15C7 19 11 6 21 6Z" stroke={light} strokeWidth="3.5" fill="none"/>
        <path d="M6 21c0-11 13-14 15-4c2-10 15-6 15 4c0 11-13 14-15 4C19 35 6 31 6 21Z" stroke={shine} strokeWidth="1.7" fill="none" opacity=".85"/>
        <circle cx="21" cy="21" r="3.4" fill={deep}/><circle cx="21" cy="21" r="2" fill={light}/>
        <path d="M0 0l8 8M42 0l-8 8M0 42l8-8M42 42l-8-8" stroke={light} strokeWidth="1.1" opacity=".78"/>
      </> }
    case 'jacquard':
      return { w: 40, h: 40, nodes: <>
        <path d="M0 20L20 0l20 20-20 20Z" fill={shadow} opacity=".79"/>
        <path d="M4 20L20 4l16 16-16 16Z" stroke={shine} strokeWidth="1.5" fill="none"/>
        <path d="M20 8q-9 9 0 12q-9 3 0 12q9-9 0-12q9-3 0-12Z" fill={light}/>
        <path d="M8 20q9-9 12 0q3-9 12 0q-9 9-12 0q-3 9-12 0Z" fill={base}/>
        <path d="M0 2h40M0 6h40M0 10h40M0 14h40M0 18h40M0 22h40M0 26h40M0 30h40M0 34h40M0 38h40" stroke={deep} strokeWidth=".55" opacity=".5"/>
      </> }
    case 'felt':
      return { w: 32, h: 29, nodes: <>
        <path d="M0 5l8 2 7-5m8 4l8 5-8 6M4 14l-4 8m10-11l8 9-2 8M2 28l9-4m11 3l6-6" stroke={light} strokeWidth="1.4" fill="none" opacity=".8"/>
        <path d="M2 4l9 7m3-9l5 5 6-1m-21 14l9 3 4-7m9 9l5 3" stroke={deep} strokeWidth="1.1" opacity=".68" fill="none"/>
        <circle cx="20" cy="14" r="1.2" fill={shine}/><circle cx="4" cy="10" r="1" fill={shadow}/>
      </> }
    case 'leather':
      return { w: 34, h: 31, nodes: <>
        <path d="M0 5l8 3 6-5 12 1 8-4M0 5l-2 9 9 7 1-13m6-5l4 12-11 6 10 8m10-25l-3 9 10 4m-10-4l-6 2 5 9 11-7m-11 7l-6 5 9 2" fill="none" stroke={deep} strokeWidth=".95" opacity=".75"/>
        <path d="M0 6l8 3 6-5 12 1 8-4M8 10l0 11 9 8M18 16l5 9 11-7" stroke={shine} strokeWidth=".65" fill="none" opacity=".68"/>
        <ellipse cx="12" cy="13" rx="1.2" ry=".7" fill={shadow}/><ellipse cx="27" cy="23" rx="1.5" ry="1" fill={shadow}/>
      </> }
    case 'coated':
      return { w: 15, h: 15, nodes: <>
        <path d="M0 0h15M0 7.5h15M0 0v15M7.5 0v15" stroke={shadow} strokeWidth=".7" opacity=".5"/>
        <path d="M1 1h4.5v4.5H1zM8.5 8.5H13V13H8.5z" fill={light} opacity=".34"/>
        <path d="M0 3h15M0 10h15" stroke={shine} strokeWidth=".6" opacity=".6"/>
      </> }
    case 'neoprene':
      return { w: 15, h: 14, nodes: <>
        <circle cx="3.5" cy="3.5" r="2.7" fill={shadow} opacity=".68"/><circle cx="11" cy="10.5" r="2.7" fill={shadow} opacity=".68"/>
        <path d="M1 2.5q2.4-3 4.7 0M8.5 9.5q2.4-3 4.7 0" stroke={light} strokeWidth=".7" fill="none"/>
        <path d="M0 0h15M7.5 0v14" stroke={shine} strokeWidth=".4" opacity=".35"/>
      </> }
    case 'crepe':
      return { w: 26, h: 28, nodes: <>
        <path d="M0 4q4-5 8 0t8 0t10 0M0 14q4-5 8 0t8 0t10 0M0 24q4-5 8 0t8 0t10 0" stroke={shadow} strokeWidth="1.8" fill="none" opacity=".7"/>
        <path d="M0 2q4-5 8 0t8 0t10 0M0 12q4-5 8 0t8 0t10 0M0 22q4-5 8 0t8 0t10 0" stroke={light} strokeWidth="1.45" fill="none"/>
        <path d="M3 0l-.7 28M14 0l1.2 28M23 0l-.4 28" stroke={deep} strokeWidth=".45" opacity=".5"/>
      </> }
    case 'terry':
      return { w: 22, h: 19, nodes: <>
        <path d="M0 10C0 0 13 0 11 9S-1 19 0 10M11 19c0-9 13-10 11-1M11 0c0 9-12 10-11 1" stroke={deep} strokeWidth="3.2" opacity=".7" fill="none"/>
        <path d="M1 9C1 0 13 1 10 8S0 18 1 9M12 18c0-8 12-9 10-1M12 0c0 8-12 9-10 0" stroke={light} strokeWidth="2.4" fill="none"/>
        <path d="M2 9Q1 3 6 3M13 18q0-6 5-6" stroke={shine} strokeWidth=".7" fill="none" opacity=".85"/>
      </> }
  }
}

const glossy: TextureKind[] = ['silk','satin','organza','velvet','leather','coated']
const fuzzy: TextureKind[] = ['wool','fleece','felt','velvet','terry']
const open: TextureKind[] = ['chiffon','organza','tulle','lace']

/** Muestra sintética original: color base y relieves se calculan independientemente. */
export default function Texture({ type, color, label, className='', zoom=false }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const rgb = parseColor(color)
  const base = tone(rgb, 0)
  const shades = { base, light: tone(rgb, .21), shine: tone(rgb, glossy.includes(type) ? .48 : .31), shadow: tone(rgb, -.19), deep: tone(rgb, -.38) }
  const p = pattern(type, shades)
  const scale = zoom ? 2.1 : 1
  const gloss = glossy.includes(type)
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice"
    className={`textile-texture ${className}`.trim()} role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true} focusable="false"
    style={{backgroundColor:base}}>
    <defs>
      <pattern id={`p${uid}`} width={p.w} height={p.h} patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>{p.nodes}</pattern>
      <linearGradient id={`fold${uid}`} x1="0" y1="0" x2="1" y2=".85" gradientUnits="objectBoundingBox">
        <stop stopColor="#fff" stopOpacity={gloss ? .4 : .13}/><stop offset=".21" stopColor="#fff" stopOpacity={gloss ? .11 : .03}/>
        <stop offset=".42" stopColor="#000" stopOpacity={gloss ? .16 : .065}/><stop offset=".61" stopColor="#fff" stopOpacity={gloss ? .23 : .07}/>
        <stop offset=".79" stopColor="#000" stopOpacity={gloss ? .04 : .035}/><stop offset="1" stopColor="#000" stopOpacity={gloss ? .26 : .12}/>
      </linearGradient>
      <radialGradient id={`v${uid}`} cx=".34" cy=".25" r=".85">
        <stop stopColor="#fff" stopOpacity=".09"/><stop offset=".7" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".12"/>
      </radialGradient>
    </defs>
    <rect width="320" height="220" fill={base}/>
    {open.includes(type) && <rect width="320" height="220" fill="#fff" opacity=".12"/>}
    <rect width="320" height="220" fill={`url(#p${uid})`} opacity={fuzzy.includes(type)? .91 : .97}/>
    <rect width="320" height="220" fill={`url(#fold${uid})`} />
    <rect width="320" height="220" fill={`url(#v${uid})`} />
  </svg>
}
