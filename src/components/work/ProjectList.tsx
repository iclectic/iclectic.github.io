'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { SmartLink } from '@/components/ui/Glide'
import { projects, type ProjectType } from '@/data/projects'
import Cover from './Cover'

type Filter = 'All' | ProjectType

const filters: { id: Filter; label: string }[] = [
  { id: 'All', label: 'Everything' },
  { id: 'Developer tool', label: 'Developer tools' },
  { id: 'Application', label: 'Applications' },
  { id: 'Community tool', label: 'Community tools' },
]

const GLIDE = 'cubic-bezier(0.32, 0.72, 0, 1)'

/** Projects glide to their new places when the filter changes. */
export default function ProjectList() {
  const [filter, setFilter] = useState<Filter>('All')
  const nodes = useRef(new Map<string, HTMLElement>())
  const before = useRef<Map<string, DOMRect> | null>(null)
  const shown = projects.filter((project) => filter === 'All' || project.type === filter)

  function choose(next: Filter) {
    // Measured now, so a second click in the middle of a move starts from where things are.
    before.current = new Map([...nodes.current].map(([slug, node]) => [slug, node.getBoundingClientRect()]))
    setFilter(next)
  }

  useLayoutEffect(() => {
    const from = before.current
    before.current = null
    if (!from) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    nodes.current.forEach((node, slug) => {
      node.getAnimations().forEach((animation) => animation.cancel())
      const old = from.get(slug)
      const now = node.getBoundingClientRect()
      if (!old || reduced) {
        node.animate([{ opacity: 0, transform: reduced ? 'none' : 'scale(0.94)' }, { opacity: 1, transform: 'none' }], {
          duration: reduced ? 200 : 420, delay: old ? 0 : 90, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards',
        })
        return
      }
      node.animate(
        [
          { transformOrigin: '0 0', transform: `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})` },
          { transformOrigin: '0 0', transform: 'none' },
        ],
        { duration: 520, easing: GLIDE }
      )
    })
  }, [filter])

  return (
    <>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Show">
        {filters.map((item) => (
          <button key={item.id} type="button" className="pill" aria-pressed={filter === item.id} onClick={() => choose(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{`${shown.length} projects shown`}</p>

      <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
        {shown.map((project, index) => (
          <li
            key={project.slug}
            ref={(node) => {
              if (node) nodes.current.set(project.slug, node)
              else nodes.current.delete(project.slug)
            }}
            // Two large, then three across, so the page has a rhythm.
            className={index % 5 < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
          >
            <article>
              <SmartLink href={project.story ? `/projects/${project.slug}` : project.repo} className="lift group block">
                <span data-glide className="block aspect-[4/3] overflow-hidden rounded-2xl">
                  <Cover cover={project.cover} eager={index < 2} />
                </span>
                <h2 className="mt-4 text-heading group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                  {project.name}
                </h2>
              </SmartLink>
              <p className="mt-1.5 max-w-[46ch]">{project.line}</p>
              <p className="mt-2 text-small text-soft">
                {project.status}. {project.stack.join(', ')}.
                {project.story ? '' : ' Opens on GitHub.'}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
