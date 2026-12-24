import { useCallback, useEffect, useState } from 'react'
import { isZoneId, type ZoneId } from '../data/zones'

/**
 * Hash-based routing: #/zone/web  or  #/zone/web/project/my-slug
 * Works on GitHub Pages without any server rewrite rules, and every
 * location / project gets a shareable link.
 */
export interface Route {
  zone?: ZoneId
  project?: string
}

function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const route: Route = {}
  for (let i = 0; i < parts.length; i += 2) {
    const value = decodeURIComponent(parts[i + 1] ?? '')
    if (parts[i] === 'zone' && isZoneId(value)) route.zone = value
    if (parts[i] === 'project' && value) route.project = value
  }
  return route
}

function format(route: Route) {
  let hash = ''
  if (route.zone) hash += `/zone/${route.zone}`
  if (route.zone && route.project) hash += `/project/${encodeURIComponent(route.project)}`
  return hash ? `#${hash}` : ''
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((next: Route) => {
    const hash = format(next)
    if (hash) window.location.hash = hash
    else history.pushState(null, '', window.location.pathname + window.location.search)
    setRoute(parse(hash))
  }, [])

  return [route, navigate] as const
}
