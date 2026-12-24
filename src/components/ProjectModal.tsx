/**
 * A project's own page: a full case study.
 * header picture → title → facts → sections (from Markdown `##` headings) → more projects.
 *
 * A heading may end with a layout tag: `## The Problem {cards}`, `## Process {steps}`,
 * `## Wireframes {gallery}` — the section is then laid out as cards, a numbered timeline
 * or an image gallery.
 */
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { site } from '../config/site'
import { zoneById, zoneText } from '../data/zones'
import { assetUrl, projects, projectText, type Project } from '../lib/content'
import { useLang } from '../lib/i18n'
import { Markdown } from './Markdown'
import { TechStack } from './TechStack'
import { ProjectCover } from './ZonePanel'

interface Section {
  id: string
  title: string
  layout: '' | 'cards' | 'steps' | 'gallery'
  body: string
}

function splitSections(md: string): { intro: string; sections: Section[] } {
  const parts = md.split(/^## /m)
  const intro = parts.shift()?.trim() ?? ''
  const sections = parts.map((chunk, i) => {
    const nl = chunk.indexOf('\n')
    const head = (nl === -1 ? chunk : chunk.slice(0, nl)).trim()
    const body = nl === -1 ? '' : chunk.slice(nl + 1).trim()
    const m = head.match(/\s*\{(cards|steps|gallery)\}\s*$/)
    const title = m ? head.slice(0, m.index).trim() : head
    const layout = (m?.[1] ?? '') as Section['layout']
    // in cards / steps the bold title sits on its own line, so drop the "—" after it
    const tidy = layout === 'cards' || layout === 'steps' ? body.replace(/^(\s*(?:[-*]|\d+\.)\s+\*\*[^*]+\*\*)\s*[—–:-]\s+/gm, '$1 ') : body
    return { id: `s${i + 1}`, title, layout, body: tidy }
  })
  return { intro, sections }
}

export function ProjectModal({
  project,
  onClose,
  onOpenProject,
}: {
  project: Project
  onClose: () => void
  onOpenProject: (p: Project) => void
}) {
  const { lang, t } = useLang()
  const zone = zoneById[project.zone]
  const zt = zoneText(zone, lang)
  const text = projectText(project, lang)
  const backRef = useRef<HTMLButtonElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true })
  }, [project.slug])

  const { intro, sections } = useMemo(() => splitSections(text.body), [text.body])

  // highlight the section you're reading in the index
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { root, rootMargin: '-15% 0px -70% 0px' },
    )
    root.querySelectorAll('section[data-cs]').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [sections])

  const jump = (id: string) => scroller.current?.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })


  const links = [
    { href: project.demo, label: t('liveSite') },
    { href: project.figma, label: t('figma') },
    { href: project.repo, label: t('source') },
  ].filter((l) => l.href)

  const more = [
    ...projects.filter((p) => p.zone === project.zone && p.slug !== project.slug),
    ...projects.filter((p) => p.zone !== project.zone),
  ].slice(0, 3)

  const facts = [
    { label: t('client'), value: text.client },
    { label: t('myRole'), value: text.role },
    { label: t('timeline'), value: project.timeline || project.year },
  ].filter((f) => f.value)


  return (
    <motion.div
      ref={scroller}
      role="main"
      aria-labelledby="project-title"
      className="fixed inset-0 z-40 overflow-y-auto bg-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* page header */}
      <nav className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-choco-100/80 bg-cream/85 px-4 py-3 backdrop-blur-md md:px-8">
        <button
          ref={backRef}
          onClick={onClose}
          className="rounded-full bg-white px-4 py-2 text-sm font-bold text-choco-700 shadow-sm transition hover:bg-mint-100"
        >
          ← {t('backTo')} {zt.name}
        </button>
        <p className="truncate text-right font-display text-sm font-bold text-choco-700">
          {site.name}
          <span className="hidden font-medium text-choco-500 sm:inline"> · {site.role}</span>
        </p>
      </nav>

      {/* hero */}
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[70%]"
          style={{ background: `radial-gradient(60% 80% at 15% 0%, #ffffffcc, transparent 60%), linear-gradient(160deg, ${zone.color}, transparent 85%)`,
            maskImage: 'linear-gradient(to bottom, #000 35%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 35%, transparent)',
          }}
        />
        <header className="page-frame relative pt-12 text-center md:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wide text-choco-500 shadow-sm">
            {zone.icon} {t('caseStudy')} · {zt.name}
          </p>
          <h1 id="project-title" className="mt-4 font-display text-4xl leading-[1.1] font-bold text-balance md:text-6xl xl:text-7xl">
            {text.title}
          </h1>
          {text.summary && <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-pretty text-choco-700 md:text-xl">{text.summary}</p>}
          {links.length > 0 && (
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              {links.map((l, i) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={`pill-button px-5 py-2.5 text-[15px] ${i === 0 ? 'is-accent' : ''}`}>
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </header>
        <div className="page-frame relative mt-10 md:mt-14">
          <Hero project={project} color={zone.color} icon={zone.icon} onZoom={(src) => setZoom({ src, alt: text.title })} />
        </div>
      </div>

      {/* facts */}
      <dl className="page-frame mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
        {facts.map((f) => (
          <div key={f.label} className="rounded-3xl bg-white p-5 shadow-[0_10px_30px_-22px_rgb(63_42_34/0.6)]">
            <dt className="text-[11px] font-bold tracking-[0.14em] text-choco-300 uppercase">{f.label}</dt>
            <dd className="mt-1.5 text-[15px] leading-snug font-semibold text-choco-900">{f.value}</dd>
          </div>
        ))}
      </dl>

      {/* 30-second summary */}
      {project.glance && (
        <section aria-label="At a glance" className="page-frame mt-4 md:mt-5">
          <div className="grid gap-px overflow-hidden rounded-[28px] bg-choco-100 shadow-[0_14px_40px_-28px_rgb(63_42_34/0.55)] md:grid-cols-3">
            {[
              { label: 'The problem', value: project.glance.problem, dot: '#f2a7b8' },
              { label: 'What I built', value: project.glance.built, dot: '#8fd3b6' },
              { label: 'Result', value: project.glance.result, dot: '#9cc9f0' },
            ].map((g) => (
              <div key={g.label} className="bg-white p-5 md:p-6">
                <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-choco-300 uppercase">
                  <span className="size-2 rounded-full" style={{ background: g.dot }} />
                  {g.label}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-choco-900">{g.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <TechStack slug={project.slug} tags={project.tags} />


      {/* body + side index */}
      <div className="page-frame mt-14 pb-24 md:mt-20 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-16">
        {sections.length > 1 && (
          <>
            {/* phones / tablets: a small jump menu that stays at the top */}
            <div className="sticky top-[60px] z-10 -mx-1 mb-8 lg:hidden">
              <label className="sr-only" htmlFor="jump">
                Jump to section
              </label>
              <select
                id="jump"
                value={activeId || sections[0].id}
                onChange={(e) => jump(e.target.value)}
                className="w-full appearance-none rounded-full bg-white/95 px-5 py-3 text-sm font-bold text-choco-700 shadow-[0_8px_24px_-14px_rgb(63_42_34/0.5)] ring-1 ring-choco-100 backdrop-blur"
                style={{ backgroundImage: 'none' }}
              >
                {sections.map((s, i) => (
                  <option key={s.id} value={s.id}>
                    {String(i + 1).padStart(2, '0')} · {s.title}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-xs text-choco-500" aria-hidden>
                ▼
              </span>
            </div>
            {/* desktop: index on the left */}
            <aside className="hidden lg:block" aria-label="On this page">
              <ol className="sticky top-24 space-y-1 border-l-2 border-choco-100 text-[15px]">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <button
                      onClick={() => jump(s.id)}
                      aria-current={activeId === s.id ? 'true' : undefined}
                      className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-left transition ${
                        activeId === s.id ? 'border-mint-600 font-bold text-choco-900' : 'border-transparent text-choco-500 hover:text-choco-900'
                      }`}
                    >
                      <span className="mr-2 text-xs text-choco-300 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      {s.title}
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
          </>
        )}
        <div className="case-study min-w-0">
          {intro && <Markdown onImageClick={(src, alt) => setZoom({ src, alt })}>{intro}</Markdown>}
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} data-cs className={`cs-section scroll-mt-32 lg:scroll-mt-24 ${s.layout ? `cs-${s.layout}` : ''}`}>
              <p className="cs-num">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="cs-title">{s.title}</h2>
              <Markdown onImageClick={(src, alt) => setZoom({ src, alt })}>{s.body}</Markdown>
            </section>
          ))}
        </div>
      </div>

      {more.length > 0 && (
        <section className="bg-mint-50 py-14 md:py-20">
          <h2 className="text-center font-display text-3xl font-bold">{t('seeMore')}</h2>
          <div className="page-frame mt-8 grid gap-5 sm:grid-cols-3">
            {more.map((p) => {
              const z = zoneById[p.zone]
              const pt = projectText(p, lang)
              return (
                <button
                  key={p.slug}
                  onClick={() => onOpenProject(p)}
                  className="group overflow-hidden rounded-[26px] bg-white text-left shadow-[0_14px_34px_-22px_rgb(63_42_34/0.6)] transition hover:-translate-y-1"
                >
                  <ProjectCover project={p} color={z.color} icon={z.icon} className="h-40 w-full text-4xl transition duration-500 group-hover:scale-[1.03]" />
                  <div className="p-5">
                    <p className="text-xs text-choco-500">
                      {z.icon} {zoneText(z, lang).name} · {p.year}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold group-hover:text-sky-600">{pt.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-choco-500">{pt.summary}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* image zoom */}
      <AnimatePresence>
        {zoom && (
          <motion.div
            className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center bg-choco-900/80 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(null)}
          >
            <motion.figure initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="max-h-full max-w-6xl">
              <img src={zoom.src} alt={zoom.alt} className="max-h-[82vh] w-auto rounded-2xl bg-white shadow-2xl" />
              {zoom.alt && <figcaption className="mt-3 text-center text-sm text-cream/90">{zoom.alt}</figcaption>}
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/**
 * Header picture. Several screens → a row of phones; one tall screenshot → a phone in the middle;
 * a wide image → a browser-style frame; nothing yet → a soft coloured banner with the spot's icon.
 */
function Hero({ project, color, icon, onZoom }: { project: Project; color: string; icon: string; onZoom: (src: string) => void }) {
  const shots = project.screens.length ? project.screens : project.cover ? [project.cover] : []
  const [wide, setWide] = useState<boolean | null>(null)

  if (!shots.length) {
    return (
      <div
        className="grid h-56 place-items-center rounded-[28px] text-7xl shadow-[0_30px_60px_-40px_rgb(63_42_34/0.6)] md:h-72"
        style={{ background: `radial-gradient(circle at 25% 20%, #ffffffd9, transparent 55%), ${color}` }}
        aria-hidden
      >
        {icon}
      </div>
    )
  }
  if (shots.length === 1 && wide !== false) {
    return (
      <button onClick={() => onZoom(assetUrl(shots[0]))} className="block w-full cursor-zoom-in overflow-hidden rounded-[22px] bg-white text-left shadow-[0_40px_80px_-40px_rgb(63_42_34/0.55)] ring-1 ring-choco-100">
        <span className="flex items-center gap-1.5 border-b border-choco-100 bg-cream px-4 py-2.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-blush" />
          <span className="size-2.5 rounded-full bg-[#f6d98b]" />
          <span className="size-2.5 rounded-full bg-mint-400" />
        </span>
        <img
          src={assetUrl(shots[0])}
          alt=""
          className="block w-full"
          onLoad={(e) => setWide(e.currentTarget.naturalWidth >= e.currentTarget.naturalHeight)}
        />
      </button>
    )
  }
  return (
    <div className="flex items-end justify-center gap-4 md:gap-8">
      {shots.slice(0, 3).map((src, i) => (
        <button key={src} onClick={() => onZoom(assetUrl(src))} className={`cursor-zoom-in ${shots.length === 3 && i !== 1 ? 'hidden translate-y-6 sm:block' : ''}`}>
          <img
            src={assetUrl(src)}
            alt=""
            className="w-44 rounded-[30px] border-[7px] border-choco-900 bg-white shadow-2xl md:w-60"
            style={{ aspectRatio: '9 / 19', objectFit: 'cover', objectPosition: 'top' }}
          />
        </button>
      ))}
    </div>
  )
}
