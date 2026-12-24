/**
 * "Tech stack" card on a project page: a GitHub-style language bar
 * and the tools grouped by layer (src/data/stack.ts).
 */
import { motion } from 'motion/react'
import { langColor, stacks } from '../data/stack'
import { useLang } from '../lib/i18n'

export function TechStack({ slug, tags }: { slug: string; tags: string[] }) {
  const { t } = useLang()
  const stack = stacks[slug]
  if (!stack && !tags.length) return null
  const langs = stack?.languages ?? []
  const groups = stack?.groups.length ? stack.groups : [['', tags] as [string, string[]]]

  return (
    <section className="page-frame mt-4 md:mt-5" aria-labelledby="stack-title">
      <div className="grid gap-6 rounded-[28px] bg-white p-6 shadow-[0_10px_30px_-22px_rgb(63_42_34/0.6)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:p-8">
        {langs.length > 0 && (
          <div>
            <h2 id="stack-title" className="font-display text-lg font-bold">
              {t('languages')}
            </h2>
            <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-choco-100" role="img" aria-label={langs.map(([l, p]) => `${l} ${p}%`).join(', ')}>
              {langs.map(([l, p], i) => (
                <motion.span
                  key={l}
                  className="h-full first:rounded-l-full last:rounded-r-full"
                  style={{ background: langColor[l] ?? langColor.Other, marginLeft: i ? 2 : 0 }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${p}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: 'easeOut' }}
                />
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {langs.map(([l, p]) => (
                <li key={l} className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full" style={{ background: langColor[l] ?? langColor.Other }} />
                  <span className="font-bold text-choco-900">{l}</span>
                  <span className="text-choco-500 tabular-nums">{p.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-choco-300">{t('langNote')}</p>
          </div>
        )}
        <div className={langs.length ? 'md:border-l md:border-choco-100 md:pl-8' : 'md:col-span-2'}>
          <h2 className="font-display text-lg font-bold" id={langs.length ? undefined : 'stack-title'}>
            {t('techStack')}
          </h2>
          <dl className="mt-4 space-y-3">
            {groups.map(([g, items]) => (
              <div key={g} className="grid gap-1.5 sm:grid-cols-[110px_1fr] sm:gap-3">
                {g && <dt className="pt-1 text-[11px] font-bold tracking-[0.14em] text-choco-300 uppercase">{g}</dt>}
                <dd className="flex flex-wrap gap-1.5">
                  {items.map((it) => (
                    <span key={it} className="rounded-full bg-mint-50 px-3 py-1 text-sm font-semibold text-choco-700 ring-1 ring-mint-200">
                      {it}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
