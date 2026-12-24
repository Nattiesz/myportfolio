/**
 * A project's design system, drawn live from a ```design block in its Markdown:
 * colour swatches, type specimens in the real fonts (loaded from Google Fonts on demand)
 * and corner radii.
 *
 * ```design
 * {
 *   "colors": [{ "name": "Sky", "hex": "#73BDE0", "role": "Primary — buttons, highlights" }],
 *   "gradient": { "name": "Page background", "css": "linear-gradient(180deg, #BEE2F4, #F5F1E8)" },
 *   "fonts": [{ "family": "Archivo", "google": "Archivo:wght@800", "weight": 800, "role": "Display", "sample": "WISHLIST" }],
 *   "radius": [12, 20, 26, 999]
 * }
 * ```
 */
import { useEffect } from 'react'

export interface DesignData {
  colors?: { name: string; hex: string; role?: string }[]
  gradient?: { name: string; css: string }
  fonts?: { family: string; google?: string; weight?: number; italic?: boolean; role?: string; sample?: string; fallback?: string }[]
  radius?: number[]
}

const loaded = new Set<string>()

function useGoogleFonts(specs: string[]) {
  const key = specs.join('|')
  useEffect(() => {
    const todo = key.split('|').filter((s) => s && !loaded.has(s))
    if (!todo.length) return
    todo.forEach((s) => loaded.add(s))
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?${todo.map((s) => `family=${s.replace(/ /g, '+')}`).join('&')}&display=swap`
    document.head.appendChild(link)
  }, [key])
}

/** Dark or light text for a swatch, by luminance. */
function inkOn(hex: string) {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6)
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum > 0.6 ? '#3f2a22' : '#ffffff'
}

export function DesignSystem({ data }: { data: DesignData }) {
  const fonts = data.fonts ?? []
  const colors = data.colors ?? []
  const radius = data.radius ?? []
  const accent = colors[0]?.hex ?? '#8fd3b6'
  useGoogleFonts(fonts.map((f) => f.google ?? '').filter(Boolean))

  return (
    <div className="ds my-8 grid gap-4 lg:grid-cols-3">
      {/* colour: a palette strip */}
      {colors.length > 0 && (
        <section className="ds-panel lg:col-span-3">
          <p className="ds-label">Colour</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 xl:grid-cols-8">
            {colors.map((c) => (
              <li key={c.hex + c.name} className="min-w-0">
                <div
                  className="flex h-20 items-end rounded-2xl p-2.5 font-mono text-[11px] font-semibold tracking-wide ring-1 ring-black/5 ring-inset md:h-24"
                  style={{ background: c.hex, color: inkOn(c.hex) }}
                >
                  {c.hex.toUpperCase()}
                </div>
                <p className="mt-2.5 font-bold leading-tight text-choco-900">{c.name}</p>
                {c.role && <p className="mt-0.5 text-[13px] leading-snug text-choco-500">{c.role}</p>}
              </li>
            ))}
          </ul>
          {data.gradient && (
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <div className="h-10 w-full rounded-full sm:flex-1 ring-1 ring-black/5 ring-inset" style={{ background: data.gradient.css }} />
              <p className="text-sm font-semibold text-choco-700 sm:max-w-[45%]">{data.gradient.name}</p>
            </div>
          )}
        </section>
      )}

      {/* typography: one row per font */}
      {fonts.length > 0 && (
        <section className={`ds-panel ${radius.length ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          <p className="ds-label">Typography</p>
          <ul className="divide-y divide-choco-100">
            {fonts.map((f) => (
              <li key={f.family + f.role + f.weight} className="grid gap-2 py-5 first:pt-1 last:pb-0 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-center sm:gap-6">
                <div>
                  <p className="font-bold leading-tight text-choco-900">{f.family}</p>
                  <p className="mt-0.5 text-[13px] text-choco-500">
                    {f.weight ?? 400}
                    {f.italic ? ' italic' : ''}
                    {f.role ? ` · ${f.role}` : ''}
                  </p>
                </div>
                <p
                  className="break-words text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.1] text-choco-900"
                  style={{
                    fontFamily: `'${f.family}', ${f.fallback ?? 'sans-serif'}`,
                    fontWeight: f.weight ?? 400,
                    fontStyle: f.italic ? 'italic' : 'normal',
                  }}
                >
                  {f.sample ?? 'Aa Bb Cc'}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* shape: the corner radii, drawn in the project's own colour */}
      {radius.length > 0 && (
        <section className={`ds-panel ${fonts.length ? '' : 'lg:col-span-3'}`}>
          <p className="ds-label">Shape</p>
          <ul className="grid grid-cols-2 gap-3">
            {radius.map((r) => (
              <li key={r} className="flex flex-col items-center gap-2">
                <div
                  className="h-16 w-full max-w-[120px] border-2"
                  style={{ borderRadius: r >= 999 ? 999 : r, borderColor: accent, background: `${accent}1f` }}
                />
                <span className="text-[13px] font-bold text-choco-700">{r >= 999 ? 'Pill' : `${r}px`}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
