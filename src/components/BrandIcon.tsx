/**
 * Real brand logos for the contact links (paths from simple-icons, CC0).
 * LinkedIn is no longer in simple-icons, so its mark is kept here.
 */
import { siDribbble, siGithub, siInstagram } from 'simple-icons'

const linkedin = {
  hex: '0A66C2',
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
}

const icons: Record<string, { hex: string; path: string }> = {
  github: siGithub,
  dribbble: siDribbble,
  instagram: siInstagram,
  linkedin,
}

export function BrandIcon({ name, className = 'size-5' }: { name: string; className?: string }) {
  const key = name.toLowerCase()
  if (key === 'email') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#5ea8dc" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" />
        <path d="m3.5 6.5 7.2 5.6a2.1 2.1 0 0 0 2.6 0l7.2-5.6" />
      </svg>
    )
  }
  const icon = icons[key]
  if (!icon) return null
  if (key === 'instagram') {
    // Instagram's own colour is a sunset gradient, not one flat colour
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <defs>
          <radialGradient id="ig-grad" cx="0.3" cy="1.07" r="1.3">
            <stop offset="0" stopColor="#fdf497" />
            <stop offset="0.1" stopColor="#fdf497" />
            <stop offset="0.5" stopColor="#fd5949" />
            <stop offset="0.68" stopColor="#d6249f" />
            <stop offset="1" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <path d={icon.path} fill="url(#ig-grad)" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill={`#${icon.hex}`} aria-hidden>
      <path d={icon.path} />
    </svg>
  )
}
