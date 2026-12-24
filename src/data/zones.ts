/**
 * The clickable things in the room ("spots").
 *
 * `hotspot` is a rectangle in PERCENT of the room picture (0–100), so it
 * works the same for the built-in illustration and for your own AI image.
 * After swapping in a new room image, move these rectangles to sit on top
 * of the matching objects (see docs/AI-ART-GUIDE.md).
 *
 * A project appears in a spot when its Markdown front-matter says `zone: <id>`.
 */
export type ZoneId = 'about' | 'uxui' | 'web' | 'mobile' | 'lab' | 'contact'
export type ZoneKind = 'about' | 'projects' | 'contact'

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export interface Zone {
  id: ZoneId
  /** The object in the room */
  object: string
  /** The section name */
  name: string
  description: string
  /** Thai versions of object / name / description */
  th: { object: string; name: string; description: string }
  kind: ZoneKind
  icon: string
  /** Accent colour used in the panel */
  color: string
  hotspot: Rect
}

/** Room picture aspect ratio (width / height). 16:9 = 2560×1440 images. */
export const ROOM_RATIO = 16 / 9

export const zones: Zone[] = [
  {
    id: 'about',
    object: 'Bookshelf',
    name: 'About me',
    description: 'A little bit about who I am, what I love and what I can do.',
    th: { object: 'ชั้นหนังสือ', name: 'เกี่ยวกับฉัน', description: 'เรื่องราวสั้น ๆ ว่าฉันเป็นใคร ชอบอะไร และทำอะไรได้บ้าง' },
    kind: 'about',
    icon: '📚',
    color: '#c9a184',
    hotspot: { x: 76, y: 16, w: 15.5, h: 61 },
  },
  {
    id: 'web',
    object: 'Computer',
    name: 'Web projects',
    description: 'Websites and web apps I have designed and built.',
    th: { object: 'คอมพิวเตอร์', name: 'งานเว็บไซต์', description: 'เว็บไซต์และเว็บแอปที่ฉันออกแบบและพัฒนาเอง' },
    kind: 'projects',
    icon: '💻',
    color: '#a7d4f5',
    hotspot: { x: 47, y: 36, w: 16, h: 26 },
  },
  {
    id: 'uxui',
    object: 'Sketchbook',
    name: 'UX/UI design',
    description: 'Research, wireframes and interfaces — where every idea starts.',
    th: { object: 'สมุดสเก็ตช์', name: 'งาน UX/UI', description: 'รีเสิร์ช wireframe และหน้าจอ — จุดเริ่มต้นของทุกไอเดีย' },
    kind: 'projects',
    icon: '✏️',
    color: '#8fd3b6',
    hotspot: { x: 38.5, y: 51, w: 8.5, h: 12 },
  },
  {
    id: 'mobile',
    object: 'Phone',
    name: 'Mobile apps',
    description: 'Apps made to live in your pocket.',
    th: { object: 'โทรศัพท์', name: 'แอปมือถือ', description: 'แอปที่ทำมาให้อยู่ในกระเป๋าของทุกคน' },
    kind: 'projects',
    icon: '📱',
    color: '#f7b6c2',
    hotspot: { x: 64, y: 50, w: 5.5, h: 13 },
  },
  {
    id: 'lab',
    object: 'Terrarium',
    name: 'Experiments',
    description: 'Little side projects, creative coding and things still growing.',
    th: { object: 'ตู้ต้นไม้', name: 'งานทดลอง', description: 'โปรเจกต์เล็ก ๆ งานทดลอง และไอเดียที่ยังเติบโตอยู่' },
    kind: 'projects',
    icon: '🌱',
    color: '#bfe7d6',
    hotspot: { x: 5.5, y: 56, w: 16, h: 36 },
  },
  {
    id: 'contact',
    object: 'Corkboard',
    name: 'Say hi',
    description: 'Want to work together, or just say hello? Leave me a note.',
    th: { object: 'บอร์ดโน้ต', name: 'ทักทายกัน', description: 'อยากร่วมงานกัน หรือแค่อยากทักทาย ฝากข้อความไว้ได้เลย' },
    kind: 'contact',
    icon: '💌',
    color: '#f3e6da',
    hotspot: { x: 64, y: 16, w: 10.5, h: 18 },
  },
]

/** Where lamps / screens glow in night mode (percent of the room picture). */
/** Things in the room that can be switched on and off (their night glow only shows while on). */
export type RoomLight = 'lamp' | 'monitor' | 'phone'

export const nightLights: { x: number; y: number; r: number; color: string; strength?: number; when?: RoomLight }[] = [
  { x: 70, y: 51.4, r: 3.5, color: '#fff0c4', strength: 1.6, when: 'lamp' }, // lamp bulb
  { x: 68.5, y: 61, r: 11, color: '#ffcf87', when: 'lamp' }, // warm pool on the desk
  { x: 55, y: 47, r: 10, color: '#a9d6ff', when: 'monitor' }, // monitor
  { x: 66.9, y: 56, r: 4.5, color: '#ffd1dc', when: 'phone' }, // phone screen
  { x: 14, y: 67, r: 8, color: '#d4ffb0' }, // terrarium fireflies
]

/** The desk lamp's switch area (percent of the picture), clickable to turn it on/off. */
export const lampSwitch = { x: 68.8, y: 46.5, w: 5.4, h: 16 }

export const zoneById = Object.fromEntries(zones.map((z) => [z.id, z])) as Record<ZoneId, Zone>

export function isZoneId(value: string | undefined): value is ZoneId {
  return !!value && value in zoneById
}

/** Zone texts in the chosen language. */
export function zoneText(zone: Zone, lang: 'en' | 'th') {
  return lang === 'th' ? zone.th : { object: zone.object, name: zone.name, description: zone.description }
}
