/**
 * Built-in placeholder room, drawn in SVG (1600×900, i.e. 16:9).
 * It is used until you drop your own AI-generated room picture in
 * public/room/ and set `roomImage` in src/config/site.ts.
 *
 * Object positions match the hotspot rectangles in src/data/zones.ts.
 */
import { memo, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { site } from '../../config/site'

const C = {
  wallTop: '#e4f6ee',
  wall: '#cdeedf',
  wallShade: '#b9e3d0',
  mint: '#8fd3b6',
  mintDeep: '#5fb995',
  sky: '#a7d4f5',
  skyLight: '#cfe9fb',
  skyDeep: '#7bbbe8',
  cream: '#fffaf3',
  creamShade: '#f2e6d6',
  choco: '#6b4636',
  chocoDark: '#4a3128',
  wood: '#a8755a',
  woodLight: '#c9a184',
  woodDark: '#8a5a44',
  blush: '#f7b6c2',
  butter: '#ffe3a3',
}

function Defs({ night }: { night: boolean }) {
  return (
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={C.wallTop} />
        <stop offset="1" stopColor={C.wall} />
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={C.wood} />
        <stop offset="1" stopColor={C.woodDark} />
      </linearGradient>
      <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
        {night ? (
          <>
            <stop offset="0" stopColor="#1d2a5b" />
            <stop offset="1" stopColor="#5a6fb0" />
          </>
        ) : (
          <>
            <stop offset="0" stopColor="#8ccaf3" />
            <stop offset="1" stopColor="#dff1fd" />
          </>
        )}
      </linearGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#eaf6ff" />
        <stop offset="1" stopColor="#d4ecfc" />
      </linearGradient>
      <radialGradient id="glass" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="0.5" stopColor="#e8f8f1" stopOpacity="0.45" />
        <stop offset="1" stopColor="#bfe7d6" stopOpacity="0.55" />
      </radialGradient>
      <radialGradient id="softShadow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#3f2a22" stopOpacity="0.28" />
        <stop offset="1" stopColor="#3f2a22" stopOpacity="0" />
      </radialGradient>
      <clipPath id="windowClip">
        <rect x={190} y={130} width={330} height={320} rx={18} />
      </clipPath>
      <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#cdd1d8" />
        <path d="M0,6 L6,0" stroke="#e4e7ec" strokeWidth={1.2} />
      </pattern>
      <pattern id="rugStripes" width="40" height="100" patternUnits="userSpaceOnUse">
        <rect width="40" height="100" fill={C.skyLight} />
        <rect width="20" height="100" fill="#dcefff" />
      </pattern>
    </defs>
  )
}

function Shadow({ cx, cy, rx, ry = rx * 0.18 }: { cx: number; cy: number; rx: number; ry?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#softShadow)" />
}

function Cloud({ y, scale, duration, delay }: { y: number; scale: number; duration: number; delay: number }) {
  return (
    <g className="anim-drift" style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}>
      <g transform={`translate(150 ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={0} rx={46} ry={16} fill="#ffffff" />
        <circle cx={-14} cy={-10} r={16} fill="#ffffff" />
        <circle cx={10} cy={-14} r={20} fill="#ffffff" />
      </g>
    </g>
  )
}

/** Moon and stars in the window at night (viewBox units); the night layer adds their glow on top. */
export const NIGHT_MOON = { x: 430, y: 200, r: 34 }
export const NIGHT_STARS = [
  [230, 170],
  [300, 220],
  [260, 300],
  [360, 160],
  [480, 300],
  [400, 270],
  [330, 360],
  [220, 390],
  [470, 150],
  [205, 240],
] as const

function Window({ night }: { night: boolean }) {
  return (
    <g>
      {/* frame shadow + frame */}
      <rect x={178} y={124} width={354} height={346} rx={26} fill={C.wallShade} />
      <rect x={172} y={112} width={366} height={350} rx={26} fill={C.cream} />
      <rect x={190} y={130} width={330} height={320} rx={18} fill="url(#windowSky)" />
      <g clipPath="url(#windowClip)">
        {night ? (
          <>
            <circle cx={430} cy={200} r={34} fill="#fff6d8" />
            <circle cx={444} cy={192} r={30} fill="#4e62a6" opacity={0.0} />
            {NIGHT_STARS.map(([x, y], i) => (
              <circle key={i} className="anim-twinkle" style={{ animationDelay: `${i * 0.3}s` }} cx={x} cy={y} r={2.6} fill="#ffffff" />
            ))}
          </>
        ) : (
          <>
            <circle cx={440} cy={190} r={30} fill="#fff4c7" />
            <circle cx={440} cy={190} r={46} fill="#fff4c7" opacity={0.35} />
            <Cloud y={220} scale={1} duration={60} delay={-10} />
            <Cloud y={320} scale={0.7} duration={80} delay={-50} />
            <Cloud y={170} scale={0.55} duration={95} delay={-30} />
          </>
        )}
        {/* distant hills */}
        <path d="M190,420 Q280,360 370,405 T520,390 V450 H190 Z" fill={night ? '#34477f' : '#9fdcc3'} />
        <path d="M190,440 Q300,400 420,435 T520,425 V450 H190 Z" fill={night ? '#2a3a6c' : '#8fd3b6'} />
      </g>
      {/* window bars */}
      <rect x={350} y={130} width={10} height={320} fill={C.cream} />
      <rect x={190} y={286} width={330} height={10} fill={C.cream} />
      {/* sill */}
      <rect x={156} y={458} width={398} height={22} rx={10} fill={C.cream} />
      <rect x={160} y={476} width={390} height={8} rx={4} fill={C.creamShade} />
      {/* curtains */}
      <g className="anim-sway" style={{ transformOrigin: '150px 90px', animationDuration: '7s' }}>
        <path d="M120,86 C170,180 112,300 150,470 L104,470 C88,330 120,190 92,86 Z" fill={C.cream} />
        <path d="M120,86 C150,170 120,300 140,470" fill="none" stroke={C.creamShade} strokeWidth={6} />
      </g>
      <g className="anim-sway" style={{ transformOrigin: '560px 90px', animationDuration: '8s', animationDelay: '-2s' }}>
        <path d="M590,86 C540,180 598,300 560,470 L606,470 C622,330 590,190 618,86 Z" fill={C.cream} />
        <path d="M590,86 C560,170 590,300 570,470" fill="none" stroke={C.creamShade} strokeWidth={6} />
      </g>
      <rect x={80} y={78} width={550} height={12} rx={6} fill={C.woodLight} />
      <circle cx={80} cy={84} r={10} fill={C.wood} />
      <circle cx={630} cy={84} r={10} fill={C.wood} />
      {/* little plant on the sill */}
      <g transform="translate(470 458)">
        <g className="svg-anim anim-sway" style={{ animationDuration: '6s' }}>
          <path d="M0,-24 Q-4,-34 -12,-44 M0,-24 Q0,-40 0,-56 M0,-24 Q6,-36 14,-46" fill="none" stroke={C.mintDeep} strokeWidth={2.5} strokeLinecap="round" />
          <ellipse cx={-13} cy={-48} rx={6} ry={12} fill={C.mintDeep} transform="rotate(-30 -13 -48)" />
          <ellipse cx={15} cy={-50} rx={6} ry={12} fill={C.mint} transform="rotate(28 15 -50)" />
          <ellipse cx={0} cy={-60} rx={6} ry={13} fill={C.mintDeep} />
        </g>
        <path d="M-18,0 L-14,-26 L14,-26 L18,0 Z" fill={C.blush} />
        <rect x={-17} y={-28} width={34} height={6} rx={3} fill="#f39aab" />
      </g>
      <g transform="translate(250 458)">
        <rect x={-22} y={-34} width={44} height={34} rx={10} fill={C.skyLight} />
        <circle cx={-6} cy={-44} r={11} fill={C.mint} />
        <circle cx={8} cy={-46} r={12} fill={C.mintDeep} />
        <circle cx={0} cy={-56} r={10} fill={C.mint} />
      </g>
    </g>
  )
}

/** Fairy-light bulbs along the top of the wall (viewBox units); also used for their night glow. */
export const STRING_BULBS = Array.from({ length: 19 }, (_, i) => {
  const t = i / 18
  const x = 40 + t * 1520
  const y = 46 + Math.sin(t * Math.PI * 3) ** 2 * 34
  return { x, y, c: [C.butter, C.blush, '#ffffff', C.skyLight][i % 4] }
})

function StringLights({ night }: { night: boolean }) {
  const bulbs = STRING_BULBS
  return (
    <g>
      <path
        d={`M40,46 ${bulbs.map((b) => `L${b.x},${b.y}`).join(' ')}`}
        fill="none"
        stroke={C.choco}
        strokeWidth={2.5}
        strokeLinejoin="round"
        opacity={0.6}
      />
      {bulbs.map((b, i) => (
        <g key={i}>
          {/* the halo only twinkles at night; by day the lights are off */}
          {night && (
            <circle className="anim-twinkle" style={{ animationDelay: `${(i % 5) * 0.4}s` }} cx={b.x} cy={b.y + 12} r={16} fill={b.c} opacity={0.35} />
          )}
          <rect x={b.x - 3} y={b.y} width={6} height={6} fill={C.choco} opacity={0.7} />
          <ellipse cx={b.x} cy={b.y + 12} rx={6} ry={8} fill={b.c} />
        </g>
      ))}
    </g>
  )
}

function Bookshelf() {
  const books = [
    [C.mint, 30, 92],
    [C.choco, 24, 100],
    [C.skyDeep, 28, 86],
    [C.cream, 22, 96],
    [C.blush, 26, 90],
  ]
  const shelves = [270, 410, 550]
  return (
    <g>
      <Shadow cx={1340} cy={696} rx={150} ry={16} />
      <rect x={1225} y={150} width={230} height={540} rx={16} fill={C.woodLight} />
      <rect x={1240} y={165} width={200} height={510} rx={10} fill={C.wood} />
      {shelves.map((y) => (
        <rect key={y} x={1232} y={y} width={216} height={14} rx={5} fill={C.woodLight} />
      ))}
      <rect x={1232} y={675} width={216} height={15} rx={5} fill={C.woodLight} />

      {/* framed photo + vase on top shelf */}
      <g transform="translate(1290 268)">
        <rect x={-34} y={-86} width={68} height={86} rx={8} fill={C.cream} />
        <rect x={-26} y={-78} width={52} height={62} rx={5} fill={C.skyLight} />
        <circle cx={0} cy={-54} r={12} fill={C.woodLight} />
        <path d="M-20,-16 Q0,-40 20,-16 Z" fill={C.mint} />
      </g>
      <g transform="translate(1395 268)">
        <path d="M-16,0 Q-22,-28 -8,-44 L8,-44 Q22,-28 16,0 Z" fill={C.sky} />
        <line x1={-4} y1={-44} x2={-14} y2={-80} stroke={C.mintDeep} strokeWidth={3} />
        <line x1={4} y1={-44} x2={12} y2={-86} stroke={C.mintDeep} strokeWidth={3} />
        <circle cx={-14} cy={-84} r={8} fill={C.blush} />
        <circle cx={12} cy={-90} r={8} fill="#ffffff" />
      </g>

      {/* books rows */}
      {[410, 550].map((base, row) => {
        let x = 1250 + row * 8
        return (
          <g key={base}>
            {books.concat(books.slice(0, 2)).map(([color, w, h], i) => {
              const bx = x
              x += (w as number) + 3
              if (bx + (w as number) > 1436) return null
              const tilt = row === 1 && i === 5 ? -10 : 0
              return (
                <g key={i} transform={`rotate(${tilt} ${bx} ${base})`}>
                  <rect x={bx} y={base - (h as number)} width={w as number} height={h as number} rx={4} fill={color as string} />
                  <rect x={bx + 4} y={base - (h as number) + 14} width={(w as number) - 8} height={5} rx={2} fill="#ffffff" opacity={0.6} />
                </g>
              )
            })}
          </g>
        )
      })}
      {/* bottom: baskets */}
      <rect x={1252} y={600} width={84} height={72} rx={12} fill={C.creamShade} />
      <rect x={1344} y={600} width={84} height={72} rx={12} fill={C.skyLight} />
      {[618, 638, 658].map((y) => (
        <line key={y} x1={1260} y1={y} x2={1328} y2={y} stroke={C.woodLight} strokeWidth={3} opacity={0.6} />
      ))}
      <circle cx={1386} cy={636} r={8} fill={C.cream} />
    </g>
  )
}

function Corkboard() {
  return (
    <g>
      <rect x={1032} y={152} width={152} height={146} rx={14} fill={C.woodLight} />
      <rect x={1042} y={162} width={132} height={126} rx={9} fill="#e6c9a8" />
      {/* polaroid */}
      <g transform="rotate(-6 1075 210)">
        <rect x={1052} y={176} width={46} height={54} rx={3} fill="#ffffff" />
        <rect x={1057} y={181} width={36} height={34} rx={2} fill={C.mint} />
      </g>
      {/* envelope */}
      <g className="anim-float" style={{ animationDuration: '3.2s' }}>
        <g transform="rotate(5 1140 240)">
          <rect x={1112} y={220} width={58} height={40} rx={5} fill="#ffffff" />
          <path d="M1112,222 L1141,244 L1170,222" fill="none" stroke={C.blush} strokeWidth={3} strokeLinejoin="round" />
          <path d="M1141,232 c-6,-8 -16,-2 -9,6 l9,8 l9,-8 c7,-8 -3,-14 -9,-6 z" fill={C.blush} />
        </g>
      </g>
      {/* sticky notes */}
      <rect x={1118} y={172} width={40} height={36} rx={3} fill={C.butter} transform="rotate(4 1138 190)" />
      <rect x={1056} y={240} width={40} height={36} rx={3} fill={C.skyLight} transform="rotate(-3 1076 258)" />
      {[
        [1075, 178, C.blush],
        [1138, 174, C.mintDeep],
        [1141, 222, C.skyDeep],
        [1076, 242, C.choco],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={4} fill={c as string} />
      ))}
    </g>
  )
}

function Desk({ night, lamp, monitor, phone }: { night: boolean; lamp: boolean; monitor: boolean; phone: boolean }) {
  return (
    <g>
      <Shadow cx={905} cy={762} rx={330} ry={22} />
      {/* legs + drawer */}
      <rect x={622} y={578} width={18} height={182} rx={8} fill={C.woodDark} />
      <rect x={1060} y={578} width={130} height={140} rx={12} fill={C.wood} />
      <rect x={1072} y={594} width={106} height={50} rx={8} fill={C.woodLight} />
      <rect x={1072} y={654} width={106} height={50} rx={8} fill={C.woodLight} />
      <rect x={1112} y={614} width={26} height={8} rx={4} fill={C.choco} />
      <rect x={1112} y={674} width={26} height={8} rx={4} fill={C.choco} />
      <rect x={1172} y={716} width={16} height={44} rx={6} fill={C.woodDark} />
      <rect x={1062} y={716} width={16} height={44} rx={6} fill={C.woodDark} />
      {/* top */}
      <rect x={598} y={556} width={614} height={26} rx={12} fill={C.woodLight} />
      <rect x={598} y={572} width={614} height={10} rx={5} fill={C.wood} opacity={0.6} />

      {/* monitor: thin dark bezel, silver stand with a flat base */}
      <Shadow cx={880} cy={560} rx={80} ry={7} />
      <rect x={868} y={510} width={24} height={40} rx={4} fill="#e6e7ea" />
      <rect x={872} y={512} width={6} height={36} rx={3} fill="#f6f6f8" />
      <rect x={830} y={546} width={100} height={10} rx={5} fill="#eeeff2" />
      <rect x={830} y={553} width={100} height={3} rx={1.5} fill="#cfd1d6" />
      <rect x={760} y={330} width={240} height={186} rx={10} fill="#2b2a2e" />
      {/* screen: dark glass while off, the little website fades in once it's switched on */}
      <rect x={766} y={336} width={228} height={168} rx={4} fill="#1c1f27" />
      <path d="M800,336 L850,336 L780,504 L766,504 L766,420 Z" fill="#ffffff" opacity={0.05} />
      <g className="transition-opacity duration-700" style={{ opacity: monitor ? 1 : 0 }}>
        <rect x={766} y={336} width={228} height={168} rx={4} fill={night ? '#cfe8ff' : 'url(#screen)'} />
        {/* tiny website on the screen */}
        <rect x={792} y={362} width={60} height={8} rx={4} fill={C.choco} opacity={0.75} />
        <rect x={792} y={378} width={96} height={18} rx={6} fill={C.mint} />
        <rect x={792} y={402} width={70} height={6} rx={3} fill={C.choco} opacity={0.35} />
        <rect x={792} y={414} width={84} height={6} rx={3} fill={C.choco} opacity={0.35} />
        <rect x={792} y={432} width={50} height={16} rx={8} fill={C.blush} />
        <rect x={900} y={362} width={68} height={58} rx={10} fill={C.sky} />
        <circle cx={934} cy={386} r={12} fill={C.cream} />
        <rect x={900} y={428} width={32} height={56} rx={8} fill={C.mint} opacity={0.7} />
        <rect x={936} y={428} width={32} height={56} rx={8} fill={C.butter} />
        <rect x={792} y={458} width={98} height={26} rx={8} fill="#ffffff" />
      </g>
      <rect x={760} y={505} width={240} height={11} rx={5} fill="#232226" />
      <circle cx={980} cy={510.5} r={2} fill={monitor ? C.mint : '#f3a7a7'} />

      {/* keyboard + mouse */}
      <rect x={804} y={548} width={122} height={10} rx={5} fill="#ffffff" />
      <rect x={808} y={556} width={114} height={3} rx={1.5} fill="#dfe1e5" />
      <ellipse cx={942} cy={553} rx={11} ry={6} fill="#ffffff" />

      {/* Mac mini */}
      <Shadow cx={992} cy={558} rx={42} ry={5} />
      <rect x={958} y={536} width={68} height={20} rx={6} fill="#d9dbe0" />
      <rect x={958} y={536} width={68} height={6} rx={3} fill="#eef0f3" />
      <circle cx={1016} cy={549} r={1.8} fill="#ffffff" />
      <circle cx={1016} cy={549} r={3.5} fill="#ffffff" opacity={0.35} />

      {/* sketchbook + pencils (UX/UI) */}
      <g>
        <Shadow cx={690} cy={560} rx={60} ry={7} />
        <path d="M640,556 L652,532 L740,532 L734,556 Z" fill="#ffffff" />
        <path d="M688,532 L686,556" stroke={C.creamShade} strokeWidth={2} />
        <rect x={658} y={538} width={22} height={4} rx={2} fill={C.mint} />
        <rect x={694} y={538} width={30} height={10} rx={3} fill={C.skyLight} />
        <rect x={656} y={546} width={18} height={4} rx={2} fill={C.blush} />
        <g transform="translate(640 474)">
          <rect x={-2} y={30} width={34} height={52} rx={8} fill={C.mint} />
          <rect x={4} y={4} width={6} height={34} rx={2} fill={C.blush} transform="rotate(-10 7 20)" />
          <rect x={13} y={0} width={6} height={36} rx={2} fill={C.skyDeep} />
          <rect x={22} y={6} width={6} height={32} rx={2} fill={C.butter} transform="rotate(12 25 20)" />
        </g>
      </g>

      {/* mug with steam */}
      <g transform="translate(774 556)">
        <rect x={-16} y={-34} width={32} height={34} rx={8} fill={C.blush} />
        <path d="M16,-26 c14,0 14,18 0,18" fill="none" stroke={C.blush} strokeWidth={5} />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            className="svg-anim anim-steam"
            style={{ animationDelay: `${i}s` }}
            d={`M${-6 + i * 6},-40 c-6,-8 6,-14 0,-22`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* phone on a stand (Mobile) */}
      <g transform="translate(1070 556)">
        <Shadow cx={0} cy={2} rx={30} ry={5} />
        <path d="M-22,0 L-8,-16 L8,-16 L22,0 Z" fill={C.cream} />
        <rect x={-22} y={-92} width={44} height={84} rx={10} fill={C.choco} />
        <rect x={-18} y={-87} width={36} height={72} rx={7} fill="#1c1f27" />
        <path d="M-10,-87 L2,-87 L-18,-40 L-18,-60 Z" fill="#ffffff" opacity={0.06} />
        <g className="transition-opacity duration-700" style={{ opacity: phone ? 1 : 0 }}>
          <rect x={-18} y={-87} width={36} height={72} rx={7} fill={C.skyLight} />
          <rect x={-12} y={-78} width={24} height={10} rx={4} fill={C.blush} />
          <rect x={-12} y={-62} width={24} height={20} rx={4} fill={C.mint} />
          <rect x={-12} y={-38} width={24} height={14} rx={4} fill="#ffffff" />
        </g>
      </g>

      {/* desk lamp */}
      <g transform="translate(1160 556)">
        <ellipse cx={0} cy={-4} rx={26} ry={8} fill={C.mint} />
        <path d="M0,-8 L-10,-70 L-40,-104" fill="none" stroke={C.mintDeep} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        {/* bulb sits inside the shade: only a thin sliver peeks out under the rim */}
        <ellipse cx={-37.6} cy={-93.4} rx={14} ry={4.5} fill={lamp ? '#ffe9a8' : '#fbefc6'} transform="rotate(-22.6 -37.6 -93.4)" />
        <path d="M-58,-128 Q-30,-140 -14,-104 L-62,-84 Q-74,-108 -58,-128 Z" fill={C.mint} />
        <circle cx={-10} cy={-70} r={6} fill={C.mintDeep} />
      </g>
    </g>
  )
}

function Chair() {
  const white = '#fbfbfc'
  const grey = '#d5d8de'
  const greyDark = '#b9bdc5'
  const black = '#3a3638'
  return (
    <g>
      <Shadow cx={890} cy={856} rx={120} ry={14} />
      {/* five-star base + wheels */}
      {[
        [800, 846],
        [846, 858],
        [934, 858],
        [980, 846],
        [890, 836],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M890,822 L${x},${y - 8}`} stroke={white} strokeWidth={11} strokeLinecap="round" />
          <circle cx={x} cy={y} r={7} fill={black} />
        </g>
      ))}
      <circle cx={890} cy={822} r={11} fill={white} />
      {/* gas lift */}
      <rect x={884} y={752} width={12} height={70} rx={4} fill={black} />
      <rect x={886} y={790} width={4} height={26} rx={2} fill="#6d686a" />
      {/* seat */}
      <rect x={812} y={720} width={156} height={34} rx={17} fill={greyDark} />
      <rect x={816} y={714} width={148} height={30} rx={15} fill={grey} />
      {/* armrests */}
      <path d="M826,734 L818,694 L792,694" fill="none" stroke={white} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M954,734 L962,694 L988,694" fill="none" stroke={white} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={780} y={686} width={44} height={12} rx={6} fill={greyDark} />
      <rect x={956} y={686} width={44} height={12} rx={6} fill={greyDark} />
      {/* backrest: white frame + mesh */}
      <path d="M836,600 Q890,584 944,600 L934,712 Q890,722 846,712 Z" fill="url(#mesh)" stroke={white} strokeWidth={10} strokeLinejoin="round" />
      {/* spine + lumbar support */}
      <rect x={884} y={600} width={12} height={116} rx={5} fill={white} />
      <path d="M846,664 Q890,650 934,664 L930,684 Q890,672 850,684 Z" fill={white} />
      {[860, 872, 908, 920].map((x) => (
        <line key={x} x1={x} y1={664} x2={x} y2={678} stroke={greyDark} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {/* headrest */}
      <rect x={884} y={566} width={12} height={36} rx={5} fill={white} />
      <path d="M850,548 Q890,536 930,548 L926,576 Q890,584 854,576 Z" fill="url(#mesh)" stroke={white} strokeWidth={8} strokeLinejoin="round" />
      <rect x={866} y={559} width={48} height={6} rx={3} fill={black} opacity={0.75} />
    </g>
  )
}

function Terrarium({ night }: { night: boolean }) {
  return (
    <g>
      {/* big leafy plant behind */}
      <g className="anim-sway" style={{ animationDuration: '7s', transformOrigin: '92px 756px' }}>
        {[
          { tip: [56, 520], r: -40, c: C.mintDeep, s: 1.15 },
          { tip: [128, 520], r: 38, c: '#6cc39f', s: 1.15 },
          { tip: [90, 470], r: -4, c: '#6cc39f', s: 1.25 },
          { tip: [36, 610], r: -70, c: '#6cc39f', s: 1 },
          { tip: [150, 610], r: 66, c: C.mintDeep, s: 1 },
          { tip: [72, 560], r: -18, c: '#7fcfac', s: 0.95 },
          { tip: [112, 566], r: 20, c: '#5fb995', s: 0.95 },
        ].map(({ tip: [x, y], r, c, s: k }, i) => (
          <g key={i}>
            <path d={`M92,756 Q${(92 + x) / 2},${y + 120} ${x},${y + 40}`} fill="none" stroke={C.mintDeep} strokeWidth={4} strokeLinecap="round" />
            <g transform={`translate(${x} ${y + 40}) rotate(${r}) scale(${k})`}>
              <path d="M0,0 C-34,-10 -40,-62 -6,-86 C-2,-80 2,-80 6,-86 C40,-62 34,-10 0,0 Z" fill={c} />
              <path d="M0,-4 L0,-78" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2.5} strokeLinecap="round" />
              <path d="M-26,-40 L-12,-38 M26,-40 L12,-38 M-22,-62 L-9,-56 M22,-62 L9,-56" stroke={C.wall} strokeWidth={4} strokeLinecap="round" />
            </g>
          </g>
        ))}
      </g>
      <Shadow cx={92} cy={836} rx={60} ry={10} />
      <path d="M48,760 L56,836 L128,836 L136,760 Z" fill={C.cream} />
      <rect x={42} y={750} width={100} height={18} rx={8} fill={C.creamShade} />

      {/* stool */}
      <Shadow cx={222} cy={832} rx={80} ry={12} />
      <rect x={160} y={684} width={124} height={20} rx={10} fill={C.woodLight} />
      <rect x={172} y={700} width={12} height={130} rx={6} fill={C.wood} />
      <rect x={260} y={700} width={12} height={130} rx={6} fill={C.wood} />
      <rect x={176} y={770} width={92} height={8} rx={4} fill={C.wood} />

      {/* glass jar terrarium */}
      <g>
        <ellipse cx={222} cy={680} rx={58} ry={10} fill={C.choco} opacity={0.15} />
        <path d="M172,676 Q164,590 186,556 L258,556 Q280,590 272,676 Z" fill="url(#glass)" />
        <path d="M176,676 Q170,640 174,628 L270,628 Q274,640 268,676 Z" fill="#8a6a4f" opacity={0.85} />
        <path d="M178,630 Q222,616 268,630" fill="none" stroke="#6cc39f" strokeWidth={10} strokeLinecap="round" />
        <ellipse cx={204} cy={610} rx={10} ry={20} fill={C.mintDeep} transform="rotate(-15 204 610)" />
        <ellipse cx={226} cy={600} rx={9} ry={26} fill="#6cc39f" />
        <ellipse cx={246} cy={612} rx={9} ry={18} fill={C.mintDeep} transform="rotate(18 246 612)" />
        <circle cx={196} cy={640} r={6} fill="#ffffff" />
        <circle cx={196} cy={640} r={2.5} fill={C.blush} />
        <rect x={182} y={540} width={80} height={18} rx={8} fill={C.woodLight} />
        <path d="M186,566 Q180,610 188,660" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        {/* fireflies */}
        {[
          [208, 580, 0],
          [238, 572, 0.8],
          [250, 596, 1.6],
          [214, 600, 2.2],
        ].map(([x, y, d], i) => (
          <circle
            key={i}
            className="anim-twinkle anim-float"
            style={{ animationDelay: `${d}s`, animationDuration: '2.6s' }}
            cx={x}
            cy={y}
            r={night ? 4 : 3}
            fill={night ? '#e9ffb8' : C.butter}
          />
        ))}
      </g>
    </g>
  )
}

/** Where the cat hangs out (viewBox units, feet on the floor). Room.tsx mirrors these for the click area. */
export const CAT_SPOT = { day: { x: 1190, y: 846 }, night: { x: 560, y: 852 } }
export const CAT_WALK_MS = 3400

const cat = { black: '#262122', blackSoft: '#3a3334', white: '#fbf8f4' }

/** Tuxedo cat head: big ears, white blaze (wider on her left), white muzzle, pink collar + yellow bell. */
function CatHead({ asleep, short = false }: { asleep: boolean; short?: boolean }) {
  // collar hugs the neck right under the chin; the walking pose shows a narrower neck
  // when walking (side view) the neck runs back toward the body, so the collar goes that way
  const collar = short ? 'M-11,27 Q8,35 27,21' : 'M-24,21 Q-1,33 22,21'
  const bellX = short ? 4 : -1
  const bellY = short ? 32 : 31
  const { black, white } = cat
  return (
    <g>
      <path d="M-30,-8 L-36,-52 L-6,-24 Z" fill={black} />
      <path d="M30,-8 L36,-52 L6,-24 Z" fill={black} />
      <path d="M-28,-14 L-32,-42 L-12,-24 Z" fill="#8f6b6b" />
      <path d="M28,-14 L32,-42 L12,-24 Z" fill="#8f6b6b" />
      <ellipse cx={0} cy={0} rx={34} ry={29} fill={black} />
      <path d="M-6,-28 Q-12,-26 -14,-10 Q-16,4 -8,10 L8,10 Q12,0 6,-12 Q4,-24 -2,-29 Z" fill={white} />
      <ellipse cx={-1} cy={13} rx={19} ry={13} fill={white} />
      {asleep ? (
        <path d="M-24,-1 q8,6 16,0 M6,-1 q8,6 16,0" fill="none" stroke="#8a7f80" strokeWidth={2.6} strokeLinecap="round" />
      ) : (
        /* big round shiny eyes */
        <g className="svg-anim anim-blink">
          <circle cx={-16} cy={-2} r={9.5} fill="#cfe07e" />
          <circle cx={14} cy={-2} r={9.5} fill="#cfe07e" />
          <circle cx={-15.5} cy={-1} r={7.2} fill="#1c1a1a" />
          <circle cx={14.5} cy={-1} r={7.2} fill="#1c1a1a" />
          <circle cx={-12.5} cy={-4.5} r={2.8} fill="#ffffff" />
          <circle cx={17.5} cy={-4.5} r={2.8} fill="#ffffff" />
          <circle cx={-18} cy={2} r={1.2} fill="#ffffff" />
          <circle cx={12} cy={2} r={1.2} fill="#ffffff" />
        </g>
      )}
      <path d="M-6,7 Q-1,5 4,7 Q2,12 -1,13 Q-4,12 -6,7 Z" fill="#f2a7b5" />
      <path d="M-1,13 v3 M-1,16 q-4,3 -7,0 M-1,16 q4,3 7,0" fill="none" stroke="#c98d97" strokeWidth={1.4} strokeLinecap="round" />
      <path d="M-14,14 L-42,8 M-14,17 L-42,18 M12,14 L40,8 M12,17 L40,18" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={1.2} strokeLinecap="round" />
      {/* pink collar: an even band across the neck, just under the chin, as wide as the neck */}
      <path d={collar} fill="none" stroke="#f490b1" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
      <g className="svg-anim anim-sway" style={{ transformOrigin: 'center top', animationDuration: '2.4s' }}>
        <circle cx={bellX} cy={bellY + 4} r={5} fill="#f8cf45" />
        <circle cx={bellX - 1.5} cy={bellY + 2.5} r={1.5} fill="#fff3b8" />
        <path d={`M${bellX - 3},${bellY + 5.5} h6`} stroke="#c99a1a" strokeWidth={1.3} strokeLinecap="round" />
      </g>
    </g>
  )
}

/** Awake: sitting loaf, looking at you. */
function CatSitting() {
  const { black, blackSoft, white } = cat
  return (
    <g>
      <Shadow cx={6} cy={2} rx={70} ry={10} />
      <g className="svg-anim anim-breathe">
        <path d="M-40,2 Q-60,2 -59,-22 Q-57,-58 -6,-61 Q56,-64 64,-18 Q68,2 46,2 Z" fill={black} />
        <path d="M14,-58 Q46,-54 56,-30" fill="none" stroke={blackSoft} strokeWidth={6} strokeLinecap="round" />
        <path d="M-34,-4 Q-38,-40 -12,-46 Q12,-40 10,-4 Z" fill={white} />
        <ellipse cx={-26} cy={-2} rx={12} ry={7} fill={white} />
        <ellipse cx={2} cy={-2} rx={12} ry={7} fill={white} />
        <path d="M-30,-3 v4 M-26,-3 v4 M-2,-3 v4 M2,-3 v4" stroke="#e2d9d0" strokeWidth={1.5} strokeLinecap="round" />
        {/* tail: comes out from behind her right side and curls round in front of her paws */}
        <path d="M54,-16 Q84,-10 72,4 Q56,13 -12,9" fill="none" stroke={blackSoft} strokeWidth={15} strokeLinecap="round" />
        <path d="M54,-16 Q84,-10 72,4 Q56,13 -12,9" fill="none" stroke={black} strokeWidth={11} strokeLinecap="round" />
      </g>
      <g transform="translate(-12 -70)">
        <CatHead asleep={false} />
      </g>
    </g>
  )
}

/** Walking, side view facing left (mirrored to walk right). Legs swing, body bobs, tail up. */
function CatWalking() {
  const { black, blackSoft, white } = cat
  const leg = (x: number, sock: boolean, delay: number) => (
    <g className="svg-anim anim-cat-leg" style={{ transformOrigin: 'center top', animationDelay: `${delay}s` }}>
      <rect x={x - 7} y={-40} width={14} height={40} rx={7} fill={black} />
      {sock && <ellipse cx={x - 2} cy={-3} rx={9} ry={5} fill={white} />}
      {!sock && <ellipse cx={x - 2} cy={-3} rx={9} ry={5} fill={black} />}
    </g>
  )
  return (
    <g>
      <Shadow cx={0} cy={2} rx={66} ry={8} />
      <g className="anim-cat-bob">
        {/* far legs (slightly darker) */}
        <g opacity={0.85}>
          {leg(-34, true, 0.25)}
          {leg(30, true, 0)}
        </g>
        {/* tail up with a curl */}
        <path d="M44,-58 Q76,-66 70,-98 Q68,-110 58,-106" fill="none" stroke={black} strokeWidth={12} strokeLinecap="round" />
        {/* body */}
        <ellipse cx={0} cy={-52} rx={54} ry={26} fill={black} />
        <path d="M-10,-74 Q22,-80 44,-64" fill="none" stroke={blackSoft} strokeWidth={6} strokeLinecap="round" />
        {/* white chest + belly */}
        <path d="M-52,-56 Q-50,-30 -26,-28 Q-4,-28 6,-34 Q-20,-40 -36,-64 Z" fill={white} />
        {/* near legs */}
        {leg(-24, true, 0)}
        {leg(38, true, 0.25)}
        {/* head */}
        <g transform="translate(-52 -84) scale(0.88)">
          <CatHead asleep={false} short />
        </g>
      </g>
    </g>
  )
}

/** Asleep: curled up in a donut, head resting on her paws, tail wrapped round, zzz. */
function CatSleeping() {
  const { black, blackSoft, white } = cat
  return (
    <g>
      <Shadow cx={0} cy={2} rx={82} ry={10} />
      <g className="svg-anim anim-breathe" style={{ animationDuration: '4.6s' }}>
        {/* round curled body */}
        <path d="M-66,0 Q-76,-56 -4,-60 Q66,-62 74,-16 Q76,2 54,2 Z" fill={black} />
        <path d="M2,-58 Q46,-56 64,-28" fill="none" stroke={blackSoft} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* white paws tucked under the chin */}
      <ellipse cx={-38} cy={-4} rx={14} ry={7} fill={white} />
      <ellipse cx={-14} cy={-3} rx={13} ry={6.5} fill={white} />
      {/* tail wrapped round the front */}
      <path d="M70,-12 Q80,6 40,8 Q8,10 -2,2" fill="none" stroke={black} strokeWidth={14} strokeLinecap="round" />
      {/* head resting low, tilted onto the paws */}
      <g transform="translate(-40 -30) rotate(-14) scale(0.92)">
        <CatHead asleep />
      </g>
      {/* zzz */}
      {[0, 1.3, 2.6].map((d, i) => (
        <text
          key={i}
          className="anim-dust"
          style={{ animationDelay: `${d}s`, animationDuration: '4s' }}
          x={-10 + i * 6}
          y={-78 - i * 6}
          fontFamily="Quicksand, sans-serif"
          fontWeight={700}
          fontSize={14 + i * 3}
          fill="#e9f3ff"
        >
          z
        </text>
      ))}
    </g>
  )
}

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

type Pt = [number, number]
/** Day spot → down in front of the chair (lower = closer to us, so she passes in front) → night spot. */
const CAT_ROUTE: Pt[] = [
  [CAT_SPOT.day.x, CAT_SPOT.day.y],
  [1090, 892],
  [700, 892],
  [CAT_SPOT.night.x, CAT_SPOT.night.y],
]
const PAW_FADE_MS = 3600

/** Cumulative distance along a polyline, as 0..1 offsets. */
function routeOffsets(route: Pt[]) {
  const lens = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]))
  const total = lens.reduce((a, b) => a + b, 0)
  let acc = 0
  return { total, offsets: [0, ...lens.map((l) => (acc += l) / total)] }
}

/** Little paw prints every ~34 units, alternating left/right feet, each fading in as she passes. */
function pawPrints(route: Pt[]) {
  const { total } = routeOffsets(route)
  const prints: { x: number; y: number; angle: number; t: number }[] = []
  let walked = 0
  let n = 0
  for (let i = 1; i < route.length; i++) {
    const [ax, ay] = route[i - 1]
    const [bx, by] = route[i]
    const len = Math.hypot(bx - ax, by - ay)
    const ux = (bx - ax) / len
    const uy = (by - ay) / len
    for (let d = (34 - (walked % 34)) % 34; d < len; d += 34) {
      const side = n++ % 2 ? 1 : -1
      // feet sit a little behind the body centre, alternating either side of the path
      prints.push({ x: ax + ux * d - uy * side * 9, y: ay + uy * d + ux * side * 9 + side * 5 + 3, angle: (Math.atan2(uy, ux) * 180) / Math.PI, t: (walked + d) / total })
    }
    walked += len
  }
  return prints
}

function PawPrint({ x, y, angle, delay }: { x: number; y: number; angle: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(2 1.15) rotate(${angle})`}>
      <g className="anim-paw" style={{ animationDelay: `${delay}ms` }} fill="#6e4b3c">
        <ellipse cx={-1} cy={0} rx={3.6} ry={3.2} />
        <circle cx={4} cy={-3.6} r={1.4} />
        <circle cx={5.4} cy={-1.2} r={1.4} />
        <circle cx={5.4} cy={1.2} r={1.4} />
        <circle cx={4} cy={3.6} r={1.4} />
      </g>
    </g>
  )
}

/**
 * Tuxedo cat. By day she sits on the right of the rug; at night she walks round
 * the front of the chair to the left and curls up to sleep (and back in the morning),
 * leaving little paw prints that fade away.
 */
function Cat({ night }: { night: boolean }) {
  const ref = useRef<SVGGElement>(null)
  // Walk only when day/night actually flips (not on first load).
  const [walk, setWalk] = useState<null | { toNight: boolean; id: number }>(null)
  const [walking, setWalking] = useState(false)
  const [shownNight, setShownNight] = useState(night)
  if (shownNight !== night) {
    setShownNight(night)
    if (!reduceMotion()) {
      setWalk({ toNight: night, id: (walk?.id ?? 0) + 1 })
      setWalking(true)
    }
  }

  const route = walk ? (walk.toNight ? CAT_ROUTE : [...CAT_ROUTE].reverse()) : CAT_ROUTE

  useLayoutEffect(() => {
    if (!walk || !ref.current) return
    const { offsets } = routeOffsets(route)
    const anim = ref.current.animate(
      route.map(([x, y], i) => ({ transform: `translate(${x}px, ${y}px)`, offset: offsets[i] })),
      { duration: CAT_WALK_MS, easing: 'linear' },
    )
    const stop = setTimeout(() => setWalking(false), CAT_WALK_MS)
    const clear = setTimeout(() => setWalk(null), CAT_WALK_MS + PAW_FADE_MS)
    return () => {
      anim.cancel()
      clearTimeout(stop)
      clearTimeout(clear)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walk])

  const prints = useMemo(() => (walk ? pawPrints(route) : []), [walk]) // eslint-disable-line react-hooks/exhaustive-deps
  const spot = night ? CAT_SPOT.night : CAT_SPOT.day
  return (
    <g>
      {walk && (
        <g key={walk.id}>
          {prints.map((p, i) => (
            <PawPrint key={i} x={p.x} y={p.y} angle={p.angle} delay={p.t * CAT_WALK_MS} />
          ))}
        </g>
      )}
      <g ref={ref} style={{ transform: `translate(${spot.x}px, ${spot.y}px)` }}>
        {walking ? (
          <g transform={walk?.toNight ? undefined : 'scale(-1 1)'}>
            <CatWalking />
          </g>
        ) : night ? (
          <CatSleeping />
        ) : (
          <CatSitting />
        )}
      </g>
    </g>
  )
}

export const RoomIllustration = memo(function RoomIllustration({
  night,
  lamp = true,
  monitor = true,
  phone = true,
}: {
  night: boolean
  lamp?: boolean
  monitor?: boolean
  phone?: boolean
}) {
  return (
    <svg viewBox="0 0 1600 900" width="100%" height="100%" overflow="visible" style={{ overflow: 'visible' }} aria-hidden>
      <Defs night={night} />
      {/* wall (extends past the picture so wide/tall screens never show a gap) */}
      <rect x={-2400} y={-1200} width={6400} height={1250} fill={C.wallTop} />
      <rect x={-2400} y={0} width={6400} height={700} fill="url(#wall)" />
      {/* wainscoting */}
      <rect x={-2400} y={520} width={6400} height={180} fill={C.wallShade} opacity={0.55} />
      {Array.from({ length: 64 }, (_, i) => (
        <rect key={i} x={-2380 + i * 100} y={540} width={80} height={140} rx={10} fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={3} />
      ))}
      <rect x={-2400} y={512} width={6400} height={10} fill="#ffffff" opacity={0.6} />

      {/* floor */}
      <rect x={-2400} y={690} width={6400} height={1400} fill={C.woodDark} />
      <rect x={-2400} y={690} width={6400} height={210} fill="url(#floor)" />
      {Array.from({ length: 30 }, (_, i) => (
        <line key={i} x1={-2400} y1={712 + i * 24} x2={4000} y2={712 + i * 24} stroke={C.woodDark} strokeOpacity={0.35} strokeWidth={2} />
      ))}
      <rect x={-2400} y={686} width={6400} height={16} fill={C.cream} />

      {/* sunlight beam */}
      {!night && <polygon points="190,130 520,130 1150,900 540,900" fill="url(#beam)" />}

      <Window night={night} />
      <StringLights night={night} />

      {/* greeting on the wall, centred in the gap between the window (ends x≈538) and the corkboard (starts x≈1032);
          a longer greeting shrinks the font so it never runs into the corkboard */}
      <text
        x={785}
        y={210}
        textAnchor="middle"
        fontFamily="Quicksand, Mali, sans-serif"
        fontWeight={700}
        fontSize={Math.min(58, 430 / (site.greeting.length * 0.47))}
        fill={C.choco}
      >
        {site.greeting}
      </text>
      <text x={785} y={256} textAnchor="middle" fontFamily="Mali, Quicksand, sans-serif" fontSize={26} fill={C.mintDeep}>
        {site.greetingSub}
      </text>

      <Corkboard />
      <Bookshelf />

      {/* rug */}
      <ellipse cx={900} cy={846} rx={430} ry={52} fill={C.cream} />
      <ellipse cx={900} cy={846} rx={410} ry={44} fill="url(#rugStripes)" />

      <Terrarium night={night} />
      <Desk night={night} lamp={lamp} monitor={monitor} phone={phone} />
      <Chair />
      <Cat night={night} />

      {/* dust in the light */}
      {!night &&
        [
          [420, 420],
          [520, 520],
          [610, 380],
          [700, 640],
          [480, 300],
          [760, 520],
          [560, 700],
          [840, 760],
        ].map(([x, y], i) => (
          <circle key={i} className="anim-dust" style={{ animationDelay: `${i * 0.7}s` }} cx={x} cy={y} r={3} fill="#ffffff" />
        ))}
    </svg>
  )
})
