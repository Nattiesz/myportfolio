/**
 * Floating top bar: name, day/night switch and a list of every spot
 * (the keyboard / screen-reader friendly way around the room).
 */
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { site } from '../config/site'
import { zones, zoneText, type ZoneId } from '../data/zones'
import { useLang } from '../lib/i18n'
import { assetUrl, projectsInZone } from '../lib/content'

interface Props {
  night: boolean
  onToggleNight: () => void
  current?: ZoneId
  onOpen: (id: ZoneId) => void
  hidden: boolean
}

export function TopBar({ night, onToggleNight, current, onOpen, hidden }: Props) {
  const [open, setOpen] = useState(false)
  const { lang, t } = useLang()

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 md:p-5">
        <a href="#" className="pill-button pointer-events-auto px-4 py-2.5 text-[15px]" aria-label={`${site.name}, ${site.role}. Back to the room`}>
          <span className="grid size-7 place-items-center rounded-full bg-mint-200 text-sm">☁️</span>
          <span className="leading-tight">
            <span className="block">{site.name}</span>
            <span className="hidden text-xs font-semibold text-choco-500 sm:block">{site.role}</span>
          </span>
        </a>

        <div className={`pointer-events-auto relative flex gap-2 transition ${hidden ? 'md:pointer-events-none md:opacity-0' : ''}`}>
          <button
            onClick={onToggleNight}
            className="pill-button size-11 justify-center text-lg"
            aria-label={night ? 'Switch to day' : 'Switch to night'}
            title={night ? 'Good morning' : 'Good night'}
          >
            <motion.span key={night ? 'moon' : 'sun'} initial={{ rotate: -90, scale: 0.4 }} animate={{ rotate: 0, scale: 1 }}>
              {night ? '🌙' : '☀️'}
            </motion.span>
          </button>
          {site.resume && (
            <a href={assetUrl(site.resume)} target="_blank" rel="noreferrer" className="pill-button h-11 px-3.5 text-sm" aria-label="Resume (PDF)" title="Resume (PDF)">
              📄 <span className="hidden sm:inline">Resume</span>
            </a>
          )}
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="pill-button is-accent px-4 py-2.5">
            ✨ <span className="hidden sm:inline">{t('explore')}</span>
          </button>

          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                className="soft-card absolute top-full right-0 mt-3 w-64 space-y-1 p-2.5"
              >
                {zones.map((z) => {
                  const count = projectsInZone(z.id).length
                  const zt = zoneText(z, lang)
                  return (
                    <li key={z.id}>
                      <button
                        onClick={() => {
                          setOpen(false)
                          onOpen(z.id)
                        }}
                        className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-mint-100 ${current === z.id ? 'bg-mint-100' : ''}`}
                      >
                        <span className="grid size-9 place-items-center rounded-xl text-lg" style={{ background: z.color }}>
                          {z.icon}
                        </span>
                        <span className="flex-1">
                          <span className="block font-bold leading-tight">{zt.name}</span>
                          <span className="block text-xs text-choco-500">{lang === 'th' ? zt.object : `the ${zt.object.toLowerCase()}`}</span>
                        </span>
                        {z.kind === 'projects' && <span className="text-sm font-bold text-choco-300">{count}</span>}
                      </button>
                    </li>
                  )
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </header>

      {!hidden && (
        <p className="pointer-events-none fixed bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-cream/90 px-5 py-2.5 text-center font-hand text-sm whitespace-nowrap text-choco-700 shadow-lg backdrop-blur">
          psst… click things in my room ✨
        </p>
      )}
    </>
  )
}
