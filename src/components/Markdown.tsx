import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { assetUrl } from '../lib/content'
import { DesignSystem, type DesignData } from './DesignSystem'

/**
 * Renders Markdown with GitHub-style tables/checklists; relative images resolve from /public.
 * An image on its own line becomes a figure whose alt text is the caption.
 */
export function Markdown({ children, onImageClick }: { children: string; onImageClick?: (src: string, alt: string) => void }) {
  return (
    <div className="md-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href = '', children }) => {
            const external = /^https?:\/\//.test(href)
            return (
              <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {children}
              </a>
            )
          },
          p: ({ node, children }) => {
            // a paragraph made only of images (one per line) → plain figures, so galleries can lay them out
            const kids = node?.children.filter((c) => !(c.type === 'text' && !c.value.trim()) && !(c.type === 'element' && c.tagName === 'br')) ?? []
            if (kids.length && kids.every((c) => c.type === 'element' && c.tagName === 'img')) {
              return <>{Array.isArray(children) ? children.filter((c) => typeof c !== 'string' || c.trim()) : children}</>
            }
            return <p>{children}</p>
          },
          // ```design { …json… }``` → live design-system board
          pre: ({ node, children }) => {
            const code = node?.children[0]
            if (code?.type === 'element' && code.tagName === 'code') {
              const cls = (code.properties?.className as string[] | undefined) ?? []
              if (cls.includes('language-design')) {
                const raw = code.children.map((c) => (c.type === 'text' ? c.value : '')).join('')
                try {
                  return <DesignSystem data={JSON.parse(raw) as DesignData} />
                } catch {
                  return <pre>Design block has invalid JSON</pre>
                }
              }
            }
            return <pre>{children}</pre>
          },
          img: ({ src = '', alt = '' }) => {
            const url = assetUrl(String(src))
            return (
              <figure className="md-figure">
                <img
                  src={url}
                  alt={alt}
                  loading="lazy"
                  onClick={onImageClick ? () => onImageClick(url, alt) : undefined}
                  className={onImageClick ? 'cursor-zoom-in' : undefined}
                />
                {alt && <figcaption>{alt}</figcaption>}
              </figure>
            )
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
