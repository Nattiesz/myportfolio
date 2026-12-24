/**
 * Side panel (bottom sheet on phones) that opens when you click something in the room.
 */
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { site } from '../config/site'
import { zoneText, type Zone } from '../data/zones'
import { aboutBody, aboutBodyTh, assetUrl, projectsInZone, projectText, type Project } from '../lib/content'
import { useLang } from '../lib/i18n'
import { BrandIcon } from './BrandIcon'
import { Markdown } from './Markdown'

interface Props {
  zone: Zone
  onClose: () => void
  onOpenProject: (slug: string) => void
}

export function ZonePanel({ zone, onClose, onOpenProject }: Props) {
  const { lang, t } = useLang()
  const zt = zoneText(zone, lang)
  return (
    <motion.aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="zone-title"
      initial={{ opacity: 0, x: 30, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 30, y: 10 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      className="soft-card fixed inset-x-2 bottom-2 z-30 flex max-h-[60svh] flex-col overflow-hidden md:inset-x-auto md:top-5 md:right-5 md:bottom-5 md:max-h-none md:w-[min(440px,42vw)]"
    >
      <header className="relative px-6 pt-6 pb-4">
        <div className="absolute -top-10 -right-10 size-40 rounded-full opacity-60 blur-2xl" style={{ background: zone.color }} />
        <div className="relative flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-[20px] text-2xl shadow-sm" style={{ background: zone.color }}>
            {zone.icon}
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="font-hand text-sm text-choco-500">{lang === 'th' ? zt.object : `the ${zt.object.toLowerCase()}`} ✧</p>
            <h2 id="zone-title" className="font-display text-[26px] leading-tight font-bold">
              {zt.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-choco-100 text-choco-700 transition hover:rotate-90 hover:bg-choco-300 hover:text-white"
            aria-label={t('close')}
          >
            ✕
          </button>
        </div>
        <p className="relative mt-3 text-choco-500">{zt.description}</p>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {zone.kind === 'about' && <AboutContent />}
        {zone.kind === 'projects' && <ProjectList zone={zone} onOpen={onOpenProject} />}
        {zone.kind === 'contact' && <ContactContent />}
      </div>
    </motion.aside>
  )
}

function AboutContent() {
  const { lang, t } = useLang()
  return (
    <div className="space-y-6">
      <Markdown>{lang === 'th' && aboutBodyTh ? aboutBodyTh : aboutBody}</Markdown>
      <section className="rounded-3xl bg-mint-50 p-5">
        <h3 className="mb-4 font-display text-lg font-bold">{t('goodAt')}</h3>
        <ul className="space-y-3">
          {site.skills.map((s, i) => (
            <li key={s.name}>
              <div className="mb-1.5 flex justify-between text-sm font-bold">
                <span>{s.name}</span>
                <span className="text-choco-300">{s.level}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: i % 2 ? 'var(--color-sky-400)' : 'var(--color-mint-400)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${s.level}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 + i * 0.06 }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
      {site.resume && (
        <a href={assetUrl(site.resume)} target="_blank" rel="noreferrer" className="pill-button is-accent px-5 py-2.5">
          {t('resume')}
        </a>
      )}
    </div>
  )
}

function ProjectList({ zone, onOpen }: { zone: Zone; onOpen: (slug: string) => void }) {
  const list = projectsInZone(zone.id)
  const { lang, t } = useLang()
  if (!list.length) {
    return <p className="rounded-3xl bg-mint-50 p-6 text-center font-hand text-choco-500">{t('empty')}</p>
  }
  return (
    <ul className="space-y-3">
      {list.map((p, i) => (
        <motion.li key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}>
          <button
            onClick={() => onOpen(p.slug)}
            className="group flex w-full gap-4 rounded-3xl bg-white/80 p-3 text-left shadow-[0_8px_24px_-14px_rgb(63_42_34/0.5)] transition hover:-translate-y-0.5 hover:bg-white"
          >
            <ProjectCover project={p} color={zone.color} icon={zone.icon} className="size-20 shrink-0 rounded-2xl" />
            <span className="min-w-0 flex-1 py-0.5">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate font-display text-[17px] font-bold">{projectText(p, lang).title}</span>
                <span className="shrink-0 text-xs font-bold text-choco-300">{p.year}</span>
              </span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-choco-500">{projectText(p, lang).summary}</span>
              <span className="mt-2 flex flex-wrap gap-1">
                {p.tags.slice(0, 3).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </span>
            </span>
          </button>
        </motion.li>
      ))}
    </ul>
  )
}

function ContactContent() {
  const { t } = useLang()
  return (
    <div className="space-y-4">
      <p className="font-hand text-choco-700">{t('reply')}</p>
      <ul className="grid grid-cols-2 gap-2.5">
        {site.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-2xl bg-white/80 px-3.5 py-3 font-bold shadow-[0_8px_24px_-14px_rgb(63_42_34/0.5)] transition hover:-translate-y-0.5 hover:bg-mint-50"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-choco-100">
                <BrandIcon name={s.label} />
              </span>
              {s.label}
            </a>
          </li>
        ))}
        {site.resume && (
          <li>
            <a
              href={assetUrl(site.resume)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-2xl bg-white/80 px-3.5 py-3 font-bold shadow-[0_8px_24px_-14px_rgb(63_42_34/0.5)] transition hover:-translate-y-0.5 hover:bg-mint-50"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-choco-100">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="#e0739a" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                  <path d="M14 3v5h5M9 13h6M9 17h4" />
                </svg>
              </span>
              Resume
            </a>
          </li>
        )}
      </ul>
    </div>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-600">{children}</span>
}

export function ProjectCover({
  project,
  color,
  icon,
  className = '',
  whole = false,
}: {
  project: Project
  color: string
  icon: string
  className?: string
  whole?: boolean
}) {
  if (project.cover) {
    // Big covers show the whole picture (phone screenshots are tall) on a soft tinted backdrop;
    // small thumbnails crop to the top of the screen.
    if (whole) {
      return (
        <span
          className={`relative block overflow-hidden ${className}`}
          style={{ background: `radial-gradient(circle at 30% 25%, #ffffffcc, transparent 60%), ${color}` }}
        >
          <img src={assetUrl(project.cover)} alt="" loading="lazy" className="absolute inset-0 size-full object-contain p-3 drop-shadow-md" />
        </span>
      )
    }
    return <img src={assetUrl(project.cover)} alt="" loading="lazy" className={`object-cover object-top ${className}`} />
  }
  // No image yet: a soft placeholder in the spot's colour.
  return (
    <span
      aria-hidden
      className={`grid place-items-center text-3xl ${className}`}
      style={{ background: `radial-gradient(circle at 30% 25%, #ffffffcc, transparent 55%), ${color}` }}
    >
      {icon}
    </span>
  )
}
