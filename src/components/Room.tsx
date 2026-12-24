/**
 * The room scene: picture (AI image or built-in drawing) + clickable hotspots,
 * night mode lighting, optional Spline 3D object and a sleepy cat.
 *
 * The picture always keeps its 16:9 shape and covers the screen; on narrow
 * screens you can drag it sideways.
 */
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import {
  lampSwitch,
  nightLights,
  ROOM_RATIO,
  zoneById,
  zones,
  zoneText,
  type RoomLight,
  type Zone,
  type ZoneId,
} from '../data/zones'
import { assetUrl, projectsInZone } from '../lib/content'
import { useLang } from '../lib/i18n'
import { CAT_WALK_MS, NIGHT_MOON, NIGHT_STARS, RoomIllustration, STRING_BULBS } from './room/RoomIllustration'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface Props {
  night: boolean
  focus?: ZoneId
  panelOpen: boolean
  onOpen: (id: ZoneId) => void
}

export function Room({ night, focus, panelOpen, onOpen }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [size, setSize] = useState({ cw: 0, ch: 0, w: 0, h: 0, cover: false })
  const dragging = useRef(false)
  const lastSize = useRef<typeof size | null>(null)

  // Screens are off and only light up while their panel is open.
  // The lamp is off by day (saving power) and can be switched on/off at night.
  const [lamp, setLamp] = useState(true)
  const lights: Record<RoomLight, boolean> = {
    lamp: night && lamp,
    monitor: panelOpen && focus === 'web',
    phone: panelOpen && focus === 'mobile',
  }

  // Landscape screens: show the WHOLE room (no dragging) and let the wall and
  // floor continue past the edges. Portrait screens: fill the height and swipe sideways.
  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return
    const measure = () => {
      const cw = el.clientWidth
      const ch = el.clientHeight
      const cover = cw / ch < 0.9
      const w = cover ? Math.max(cw, ch * ROOM_RATIO) : Math.min(cw, ch * ROOM_RATIO)
      const h = w / ROOM_RATIO
      setSize((prev) => (prev.cw === cw && prev.ch === ch ? prev : { cw, ch, w, h, cover }))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Slide the room so the chosen object sits next to the open panel; slide back when it closes.
  useEffect(() => {
    const { cw, ch, w, h } = size
    if (!w) return
    const wide = cw >= 768
    const open = panelOpen && !!focus
    const panelW = open && wide ? Math.min(460, cw * 0.42) + 24 : 0
    const panelH = open && !wide ? ch * 0.6 : 0
    const centerX = (cw - w) / 2
    const centerY = (ch - h) / 2
    const minX = Math.min(cw - w, centerX) - panelW
    const maxX = Math.max(0, centerX)
    const minY = Math.min(ch - h, centerY) - panelH
    const maxY = Math.max(0, centerY)
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

    // Resting place: centred when the whole room fits, otherwise keep the user's swipe (clamped).
    const resized = lastSize.current !== size
    lastSize.current = size
    let tx = size.cover && !resized ? clamp(x.get(), minX, maxX) : centerX
    let ty = size.cover && !resized ? clamp(y.get(), minY, maxY) : centerY
    if (open) {
      const zone = zoneById[focus]
      const cx = ((zone.hotspot.x + zone.hotspot.w / 2) / 100) * w
      const cy = ((zone.hotspot.y + zone.hotspot.h / 2) / 100) * h
      tx = clamp((cw - panelW) / 2 - cx, minX, maxX)
      ty = clamp((ch - panelH) / 2 - cy, minY, maxY)
    }
    if (resized && !open) {
      x.jump(tx)
      y.jump(ty)
      return
    }
    const spring = { type: 'spring', stiffness: 80, damping: 20 } as const
    animate(x, tx, spring)
    animate(y, ty, spring)
  }, [focus, panelOpen, size, x, y])

  const image = night && site.roomImageNight ? site.roomImageNight : site.roomImage

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-clip bg-mint-200 select-none">
      {/* with an AI image, a soft blurred copy fills any space around the room */}
      {image && (
        <img
          src={assetUrl(image)}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full scale-110 object-cover opacity-80 blur-2xl"
        />
      )}
      <motion.div
        drag={size.cover}
        dragConstraints={containerRef}
        dragElastic={0.05}
        dragTransition={{ power: 0.2, timeConstant: 200 }}
        onDragStart={() => (dragging.current = true)}
        onDragEnd={() => setTimeout(() => (dragging.current = false), 60)}
        className={`absolute top-0 left-0 ${size.cover ? 'cursor-grab active:cursor-grabbing' : ''}`}
        style={{ x, y, width: size.w, height: size.h }}
      >
        {image ? (
          <img
            src={assetUrl(image)}
            alt=""
            draggable={false}
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />
        ) : (
          <div className="pointer-events-none absolute inset-0">
            <RoomIllustration night={night} lamp={lights.lamp} monitor={lights.monitor} phone={lights.phone} />
          </div>
        )}

        <NightLayer
          night={night}
          hasNightImage={!!(image && site.roomImageNight && night)}
          lights={lights}
          beam={!image}
        />

        {site.splineScene && (
          <div
            className="absolute"
            style={{
              left: `${site.splineBox.x}%`,
              top: `${site.splineBox.y}%`,
              width: `${site.splineBox.w}%`,
              height: `${site.splineBox.h}%`,
            }}
          >
            <Suspense fallback={null}>
              <Spline scene={site.splineScene} />
            </Suspense>
          </div>
        )}

        {zones.map((zone) => (
          <Hotspot
            key={zone.id}
            zone={zone}
            active={focus === zone.id}
            onClick={() => {
              if (!dragging.current) onOpen(zone.id)
            }}
          />
        ))}

        <SleepyCat night={night} />

        {night && (
          <button
            type="button"
            aria-label={lights.lamp ? 'Turn the desk lamp off' : 'Turn the desk lamp on'}
            aria-pressed={lights.lamp}
            title={lights.lamp ? 'lamp off' : 'lamp on'}
            onClick={() => {
              if (!dragging.current) setLamp((v) => !v)
            }}
            className="absolute cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-mint-400"
            style={{
              left: `${lampSwitch.x}%`,
              top: `${lampSwitch.y}%`,
              width: `${lampSwitch.w}%`,
              height: `${lampSwitch.h}%`,
            }}
          />
        )}
      </motion.div>
    </div>
  )
}

function NightLayer({
  night,
  hasNightImage,
  lights,
  beam,
}: {
  night: boolean
  hasNightImage: boolean
  lights: Record<RoomLight, boolean>
  beam: boolean
}) {
  return (
    <AnimatePresence>
      {night && !hasNightImage && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* reaches far past the picture so the extended wall and floor get dark too */}
          <div className="absolute -inset-[300%] bg-[#2b3470] opacity-60 mix-blend-multiply" />
          {/* warm cone of light from the lamp shade down onto the desk (built-in drawing only) */}
          {beam && (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full mix-blend-screen transition-opacity duration-500"
              style={{ opacity: lights.lamp ? 1 : 0 }}
            >
              <defs>
                <linearGradient id="lampBeam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffe3a6" stopOpacity={0.55} />
                  <stop offset="1" stopColor="#ffcf87" stopOpacity={0.08} />
                </linearGradient>
              </defs>
              <polygon points="1100,470 1144,452 1180,556 1000,556" fill="url(#lampBeam)" />
            </svg>
          )}
          {/* moonlight and twinkling stars in the window (built-in drawing only) */}
          {beam && (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible mix-blend-screen"
            >
              <defs>
                <radialGradient id="moonGlow">
                  <stop offset="0" stopColor="#fff8e0" stopOpacity={0.95} />
                  <stop offset="0.32" stopColor="#fff3cf" stopOpacity={0.85} />
                  <stop offset="0.42" stopColor="#dfe6ff" stopOpacity={0.35} />
                  <stop offset="1" stopColor="#bfcaff" stopOpacity={0} />
                </radialGradient>
                <radialGradient id="starGlow">
                  <stop offset="0" stopColor="#ffffff" stopOpacity={1} />
                  <stop offset="0.3" stopColor="#fdf6d8" stopOpacity={0.6} />
                  <stop offset="1" stopColor="#fdf6d8" stopOpacity={0} />
                </radialGradient>
                <radialGradient id="moonPool">
                  <stop offset="0" stopColor="#c8d4ff" stopOpacity={0.16} />
                  <stop offset="1" stopColor="#c8d4ff" stopOpacity={0} />
                </radialGradient>
                <clipPath id="windowPane">
                  <rect x={190} y={130} width={330} height={320} rx={18} />
                </clipPath>
              </defs>
              <circle cx={NIGHT_MOON.x} cy={NIGHT_MOON.y} r={NIGHT_MOON.r * 3} fill="url(#moonGlow)" />
              {/* a soft pool of moonlight spilling onto the wall and sill */}
              <ellipse cx={355} cy={300} rx={280} ry={250} fill="url(#moonPool)" />
              <g clipPath="url(#windowPane)">
                {NIGHT_STARS.map(([x, y], i) => (
                  <g key={i} className="anim-twinkle" style={{ animationDelay: `${i * 0.3}s` }}>
                    <circle cx={x} cy={y} r={9} fill="url(#starGlow)" />
                    {i % 3 === 0 && (
                      <path
                        d={`M${x},${y - 9} L${x},${y + 9} M${x - 9},${y} L${x + 9},${y}`}
                        stroke="#ffffff"
                        strokeWidth={1.2}
                        strokeLinecap="round"
                        opacity={0.8}
                      />
                    )}
                  </g>
                ))}
              </g>
            </svg>
          )}
          {/* fairy lights along the wall glow at night (built-in drawing only) */}
          {beam && (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible mix-blend-screen"
            >
              <defs>
                {STRING_BULBS.map((b, i) => (
                  <radialGradient key={i} id={`bulbGlow${i}`}>
                    <stop offset="0" stopColor="#ffffff" stopOpacity={0.95} />
                    <stop offset="0.18" stopColor={b.c} stopOpacity={0.9} />
                    <stop offset="0.5" stopColor={b.c} stopOpacity={0.28} />
                    <stop offset="1" stopColor={b.c} stopOpacity={0} />
                  </radialGradient>
                ))}
              </defs>
              {STRING_BULBS.map((b, i) => (
                <circle
                  key={i}
                  className="anim-twinkle"
                  style={{ animationDelay: `${(i % 5) * 0.4}s` }}
                  cx={b.x}
                  cy={b.y + 12}
                  r={34}
                  fill={`url(#bulbGlow${i})`}
                />
              ))}
            </svg>
          )}
          {nightLights.map((l, i) => {
            const k = l.strength ?? 1
            const hex = (a: number) =>
              Math.round(Math.min(1, a * k) * 255)
                .toString(16)
                .padStart(2, '0')
            return (
              <div
                key={i}
                className="absolute rounded-full mix-blend-screen transition-opacity duration-500"
                style={{
                  left: `${l.x}%`,
                  top: `${l.y}%`,
                  width: `${l.r * 2}%`,
                  aspectRatio: '1',
                  transform: 'translate(-50%, -50%)',
                  opacity: !l.when || lights[l.when] ? 1 : 0,
                  background: `radial-gradient(circle, ${l.color}${hex(0.6)} 0%, ${l.color}${hex(0.25)} 35%, transparent 70%)`,
                }}
              />
            )
          })}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Hotspot({ zone, active, onClick }: { zone: Zone; active: boolean; onClick: () => void }) {
  const { x, y, w, h } = zone.hotspot
  const count = zone.kind === 'projects' ? projectsInZone(zone.id).length : 0
  const { lang } = useLang()
  const text = zoneText(zone, lang)
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${text.object}: ${text.name}`}
      className="group absolute cursor-pointer rounded-[28px] outline-none"
      style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
    >
      {/* soft highlight */}
      <span
        className={`absolute inset-0 rounded-[28px] transition duration-300 group-hover:bg-white/15 group-hover:ring-4 group-hover:ring-white/70 group-focus-visible:bg-white/15 group-focus-visible:ring-4 group-focus-visible:ring-white/80 ${
          active ? 'bg-white/15 ring-4 ring-white/80' : ''
        }`}
      />
      {/* "you can click me" sparkle */}
      <span className="absolute top-1 left-1/2 -translate-x-1/2">
        <span className="relative block size-3.5">
          <span className="anim-ping absolute inset-0 rounded-full bg-white" />
          <span className="absolute inset-0 rounded-full border-2 border-white bg-mint-400" />
        </span>
      </span>
      {/* label */}
      <span
        className={`pointer-events-none absolute -top-3 left-1/2 flex -translate-x-1/2 -translate-y-full items-center gap-1.5 rounded-full bg-cream px-3.5 py-1.5 text-sm font-bold whitespace-nowrap text-choco-900 shadow-lg transition duration-200 group-hover:-translate-y-[115%] group-hover:opacity-100 group-focus-visible:opacity-100 ${
          active ? 'opacity-100' : 'opacity-0 max-md:opacity-90'
        }`}
      >
        <span aria-hidden>{zone.icon}</span>
        {text.name}
        {count > 0 && <span className="rounded-full bg-mint-200 px-1.5 text-xs text-choco-700">{count}</span>}
      </span>
    </button>
  )
}

function SleepyCat({ night }: { night: boolean }) {
  const [meow, setMeow] = useState(false)
  return (
    <button
      type="button"
      aria-label="Pet the cat"
      onClick={() => {
        setMeow(true)
        setTimeout(() => setMeow(false), 1600)
      }}
      className="absolute cursor-pointer rounded-full"
      style={{
        // follows the cat drawn in RoomIllustration (CAT_SPOT), including her walk
        left: night ? '29.5%' : '70%',
        top: night ? '83%' : '78%',
        width: night ? '10.5%' : '9%',
        height: night ? '12%' : '16%',
        transition: `left ${CAT_WALK_MS}ms linear, top ${CAT_WALK_MS}ms linear`,
      }}
    >
      <AnimatePresence>
        {meow && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.8 }}
            animate={{ opacity: 1, y: -8, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-full bg-cream px-3 py-1 font-hand text-sm whitespace-nowrap text-choco-700 shadow-md"
          >
            {night ? 'zzz… ♡' : 'meow ♡'}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
