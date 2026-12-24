/**
 * Loads Markdown content from /content at build time.
 *
 * Vite's import.meta.glob bundles every matching file as a raw string,
 * so there is no server or database: adding a project = adding a .md file.
 */
import { isZoneId, type ZoneId } from '../data/zones'

export interface Project {
  slug: string
  title: string
  zone: ZoneId
  year: string
  role: string
  summary: string
  tags: string[]
  cover: string
  /** Extra screenshots shown side by side in the case-study header. */
  screens: string[]
  /** Who it was made for (company, client or "Personal project"). */
  client: string
  /** Free text like "Oct – Dec 2026"; falls back to the year. */
  timeline: string
  demo: string
  /** 30-second summary box */
  glance?: { problem: string; built: string; result: string }
  repo: string
  figma: string
  order: number
  body: string
  /** Thai version from <slug>.th.md (missing fields fall back to English) */
  th?: { title: string; summary: string; role: string; client: string; body: string }
}

type FrontValue = string | number | boolean | string[]

/**
 * Tiny front-matter parser (supports `key: value`, `key: [a, b]`,
 * numbers, true/false and quoted strings). Enough for this site,
 * and no Node-only dependency needed in the browser.
 */
export function parseFrontmatter(raw: string): { data: Record<string, FrontValue>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: raw }

  const data: Record<string, FrontValue> = {}
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    // strip trailing "# comments" (a # must follow whitespace, so URLs with #anchors are safe)
    const value = line.slice(idx + 1).replace(/\s+#.*$/, '').trim()
    data[key] = parseValue(value)
  }
  return { data, body: match[2].trim() }
}

function unquote(s: string) {
  return s.replace(/^(['"])(.*)\1$/, '$2')
}

function parseValue(value: string): FrontValue {
  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((v) => unquote(v.trim()))
      .filter(Boolean)
  }
  if (value === 'true') return true
  if (value === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value)
  return unquote(value)
}

const str = (v: FrontValue | undefined) => (v === undefined ? '' : String(v))

// Files starting with "_" (like _template.md) are ignored.
const projectFiles = import.meta.glob(['/content/projects/*.md', '!/content/projects/_*.md', '!/content/projects/*.th.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Thai versions: <slug>.th.md next to the English file
const thaiFiles = import.meta.glob('/content/projects/*.th.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const thaiBySlug = Object.fromEntries(
  Object.entries(thaiFiles).map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw)
    const slug = path.split('/').pop()!.replace(/\.th\.md$/, '')
    return [slug, { title: str(data.title), summary: str(data.summary), role: str(data.role), client: str(data.client), body }]
  }),
)

const aboutFile = import.meta.glob('/content/about.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const projects: Project[] = Object.entries(projectFiles)
  .map(([path, raw]): Project | null => {
    const { data, body } = parseFrontmatter(raw)
    const slug = path.split('/').pop()!.replace(/\.md$/, '')
    if (data.draft === true) return null

    let zone = str(data.zone)
    if (!isZoneId(zone)) {
      console.warn(`[content] ${slug}.md has unknown zone "${zone}", showing it in "lab".`)
      zone = 'lab'
    }

    return {
      slug,
      title: str(data.title) || slug,
      zone: zone as ZoneId,
      year: str(data.year),
      role: str(data.role),
      summary: str(data.summary),
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [String(data.tags)] : [],
      cover: str(data.cover),
      screens: Array.isArray(data.screens) ? data.screens : data.screens ? [String(data.screens)] : [],
      client: str(data.client),
      timeline: str(data.timeline),
      demo: str(data.demo),
      glance: data.problem ? { problem: str(data.problem), built: str(data.built), result: str(data.result) } : undefined,
      repo: str(data.repo),
      figma: str(data.figma),
      order: typeof data.order === 'number' ? data.order : 999,
      body,
      th: thaiBySlug[slug] as Project['th'],
    }
  })
  .filter((p): p is Project => p !== null)
  .sort((a, b) => a.order - b.order || b.year.localeCompare(a.year))

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))

export function projectsInZone(zone: ZoneId) {
  return projects.filter((p) => p.zone === zone)
}

export const aboutBody = parseFrontmatter(Object.values(aboutFile)[0] ?? '').body

const aboutThFile = import.meta.glob('/content/about.th.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
/** Thai About text, or '' if there is none yet */
export const aboutBodyTh = parseFrontmatter(Object.values(aboutThFile)[0] ?? '').body

/** A project's texts in the chosen language (Thai falls back to English per field). */
export function projectText(p: Project, lang: 'en' | 'th') {
  const th = lang === 'th' ? p.th : undefined
  return {
    title: th?.title || p.title,
    summary: th?.summary || p.summary,
    role: th?.role || p.role,
    client: th?.client || p.client,
    body: th?.body || p.body,
  }
}

/** Turns "projects/foo.png" into a URL that works under any GitHub Pages base path. */
export function assetUrl(path: string) {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
