import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { site } from './config/site'
import { zoneById, type ZoneId } from './data/zones'
import { projectBySlug } from './lib/content'
import { useHashRoute } from './lib/useHashRoute'
import { ProjectModal } from './components/ProjectModal'
import { Room } from './components/Room'
import { SparkleTrail } from './components/SparkleTrail'
import { TopBar } from './components/TopBar'
import { ZonePanel } from './components/ZonePanel'

const NIGHT_KEY = 'studio-night'

/** Night mode follows the visitor's clock unless they flip the switch. */
function initialNight() {
  const saved = localStorage.getItem(NIGHT_KEY)
  if (saved) return saved === '1'
  const hour = new Date().getHours()
  return hour >= 19 || hour < 6
}

export default function App() {
  const [route, navigate] = useHashRoute()
  const [night, setNight] = useState(initialNight)

  const zone = route.zone ? zoneById[route.zone] : undefined
  const project = route.project ? projectBySlug[route.project] : undefined

  useEffect(() => {
    document.title = project ? `${project.title} · ${site.name}` : zone ? `${zone.name} · ${site.name}` : `${site.name} — ${site.role}`
  }, [zone, project])

  const toggleNight = useCallback(() => {
    setNight((n) => {
      localStorage.setItem(NIGHT_KEY, n ? '0' : '1')
      return !n
    })
  }, [])

  const open = useCallback((id: ZoneId) => navigate({ zone: id }), [navigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (route.project) navigate({ zone: route.zone })
      else if (route.zone) navigate({})
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route, navigate])

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <h1 className="sr-only">
          {site.name} — {site.role} portfolio
        </h1>
        {/* the room stays mounted (lamp, cat, etc. keep their state) but is hidden on a project page */}
        <div className={project ? 'hidden' : undefined} aria-hidden={!!project}>
          <Room night={night} focus={route.zone} panelOpen={!!zone} onOpen={open} />
          <TopBar night={night} onToggleNight={toggleNight} current={route.zone} onOpen={open} hidden={!!zone} />

          <AnimatePresence mode="wait">
            {zone && !project && (
              <ZonePanel
                key={zone.id}
                zone={zone}
                onClose={() => navigate({})}
                onOpenProject={(slug) => navigate({ zone: zone.id, project: slug })}
              />
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {project && zone && (
            <ProjectModal
              key={project.slug}
              project={project}
              onClose={() => navigate({ zone: zone.id })}
              onOpenProject={(p) => navigate({ zone: p.zone, project: p.slug })}
            />
          )}
        </AnimatePresence>
      </main>
      <SparkleTrail />
    </MotionConfig>
  )
}
