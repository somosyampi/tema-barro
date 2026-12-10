import type { ReactElement } from 'react'

const VASE = 'M101 82h38v7c-4 2-6 5-6 10v19c26 13 41 37 41 67 0 39-24 69-54 75-30-6-54-36-54-75 0-30 15-54 41-67V99c0-5-2-8-6-10z'
const MUG = 'M70 142h100v54c0 28-22 46-50 46s-50-18-50-46z'
const FLAME = 'M120 94c11 12 14 22 8 32-3 6-10 7-14 2-6-8-2-18 6-34z'

const SCENES: Record<string, ReactElement> = {
  vase: (
    <>
      <path className="sk-blob" d="M50 78C78 34 158 26 196 64c32 32 28 96 12 140-16 46-66 72-112 60C50 252 24 210 24 164c0-36 8-58 26-86z" />
      <ellipse className="sk-shadow" cx="122" cy="262" rx="62" ry="7" />
      <path className="sk-a" d={VASE} />
      <path className="sk-light" d="M75 172c30 9 60 9 90 0M72 198c32 9 64 9 96 0" />
      <path className="sk-stem" d="M126 84c3-22 12-40 28-54M128 66c-9-8-20-11-31-8" />
      <g className="sk-b">
        <ellipse cx="156" cy="30" rx="10" ry="4.5" transform="rotate(-40 156 30)" />
        <ellipse cx="142" cy="43" rx="10" ry="4.5" transform="rotate(28 142 43)" />
        <ellipse cx="149" cy="53" rx="10" ry="4.5" transform="rotate(-28 149 53)" />
        <ellipse cx="101" cy="55" rx="10" ry="4.5" transform="rotate(14 101 55)" />
        <ellipse cx="113" cy="62" rx="9" ry="4" transform="rotate(-22 113 62)" />
      </g>
      <path className="sk-ink" transform="translate(4 -3)" d={VASE} />
    </>
  ),
  candle: (
    <>
      <path className="sk-blob" d="M40 96c16-48 84-70 132-48 44 20 50 76 40 124-10 50-48 92-100 90-48-2-78-44-80-90-1-28 0-52 8-76z" />
      <ellipse className="sk-shadow" cx="120" cy="254" rx="58" ry="7" />
      <circle className="sk-glow" cx="120" cy="110" r="32" />
      <rect className="sk-paper" x="78" y="128" width="84" height="120" rx="16" />
      <rect className="sk-b" x="85" y="150" width="70" height="91" rx="11" />
      <rect className="sk-label" x="92" y="182" width="56" height="34" rx="3" />
      <path className="sk-label-line" d="M100 194h40M105 204h30" />
      <path className="sk-wick" d="M120 150v-17" />
      <path className="sk-a" d={FLAME} />
      <rect className="sk-ink" transform="translate(4 -3)" x="78" y="128" width="84" height="120" rx="16" />
      <path className="sk-ink" transform="translate(3 -2)" d={FLAME} />
    </>
  ),
  cup: (
    <>
      <path className="sk-blob" d="M36 120c4-52 62-84 116-70 48 12 66 60 56 108-10 50-52 86-104 82-48-4-72-46-70-92 0-10 1-19 2-28z" />
      <ellipse className="sk-kraft" cx="120" cy="242" rx="80" ry="14" />
      <path className="sk-handle" d="M168 160c24-6 34 8 31 22-3 15-19 21-33 16" />
      <path className="sk-b" d={MUG} />
      <path className="sk-light" d="M71 166h98" />
      <path className="sk-steam" d="M100 124c-9-12 9-18 0-32M120 118c-9-12 9-18 0-32M140 124c-9-12 9-18 0-32" />
      <path className="sk-ink" transform="translate(4 -3)" d={MUG} />
    </>
  ),
  gift: (
    <>
      <path className="sk-blob" d="M44 84c22-46 92-62 138-36 40 22 46 80 34 126-12 48-54 82-104 78-48-4-76-46-78-92-1-28 0-52 10-76z" />
      <ellipse className="sk-shadow" cx="120" cy="254" rx="70" ry="7" />
      <rect className="sk-kraft" x="62" y="142" width="116" height="106" rx="3" />
      <rect className="sk-kraft-dark" x="54" y="122" width="132" height="30" rx="3" />
      <path className="sk-twine" d="M120 122v126M62 196h116" />
      <path className="sk-a" d="M120 122c-16-24-46-22-42-6 3 12 26 10 42 6zM120 122c16-24 46-22 42-6-3 12-26 10-42 6z" />
      <path className="sk-string" d="M120 196c22 4 40 8 62 18" />
      <g transform="rotate(-12 176 222)">
        <path className="sk-label" d="M154 206h40l8 11-8 11h-40z" />
        <circle className="sk-hole" cx="196" cy="217" r="2.5" />
        <path className="sk-label-line" d="M160 214h26M160 221h18" />
      </g>
      <rect className="sk-ink" transform="translate(4 -3)" x="62" y="142" width="116" height="106" rx="3" />
    </>
  ),
  notebook: (
    <>
      <path className="sk-blob" d="M40 92c18-50 90-68 136-42 42 24 48 82 36 128-12 48-52 80-102 76-48-4-76-44-78-90-1-26 0-48 8-72z" />
      <ellipse className="sk-shadow" cx="126" cy="250" rx="66" ry="7" />
      <rect className="sk-paper" x="72" y="58" width="116" height="178" rx="6" />
      <rect className="sk-a" x="62" y="52" width="116" height="178" rx="6" />
      <path className="sk-band" d="M160 52v178" />
      <rect className="sk-label" x="80" y="88" width="62" height="30" rx="2" />
      <path className="sk-label-line" d="M88 99h46M92 108h30" />
      <g transform="rotate(-38 150 196)">
        <rect className="sk-b" x="104" y="190" width="88" height="12" rx="2" />
        <path className="sk-kraft" d="M192 190l16 6-16 6z" />
      </g>
      <rect className="sk-ink" transform="translate(4 -3)" x="62" y="52" width="116" height="178" rx="6" />
    </>
  ),
  bowls: (
    <>
      <path className="sk-blob" d="M30 130c8-54 70-86 124-70 46 14 64 62 54 108-10 48-54 80-104 76-46-4-70-44-74-86-1-10-1-19 0-28z" />
      <ellipse className="sk-shadow" cx="120" cy="250" rx="72" ry="7" />
      <path className="sk-b" d="M52 194h136c0 30-30 52-68 52s-68-22-68-52z" />
      <path className="sk-a" d="M66 160h108c0 24-24 40-54 40s-54-16-54-40z" />
      <path className="sk-kraft" d="M82 128h76c0 18-17 30-38 30s-38-12-38-30z" />
      <path className="sk-ink" transform="translate(4 -3)" d="M52 194h136c0 30-30 52-68 52s-68-22-68-52zM66 160h108c0 24-24 40-54 40s-54-16-54-40zM82 128h76c0 18-17 30-38 30s-38-12-38-30z" />
    </>
  ),
}

export const SKETCHES = Object.keys(SCENES)

export function Sketch({ name, className = 'sketch' }: { name: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect className="sk-ground" width="240" height="300" />
      {SCENES[name] ?? SCENES.vase}
    </svg>
  )
}
