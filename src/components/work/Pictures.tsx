'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import type { Shot } from '@/data/projects'

const GLIDE = 'cubic-bezier(0.32, 0.72, 0, 1)'

/** One large picture and the rest beside it. Click a small one and the two trade places. */
export default function Pictures({ shots, name }: { shots: Shot[]; name: string }) {
  const [order, setOrder] = useState(() => shots.map((_, index) => index))
  const nodes = useRef(new Map<number, HTMLElement>())
  const before = useRef<Map<number, DOMRect> | null>(null)
  const tall = shots[0].height > shots[0].width

  function bring(position: number) {
    before.current = new Map([...nodes.current].map(([id, node]) => [id, node.getBoundingClientRect()]))
    setOrder((current) => {
      const next = [...current]
      ;[next[0], next[position]] = [next[position], next[0]]
      return next
    })
  }

  useLayoutEffect(() => {
    const from = before.current
    before.current = null
    if (!from) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    nodes.current.forEach((node, id) => {
      const old = from.get(id)
      if (!old) return
      node.getAnimations().forEach((animation) => animation.cancel())
      const now = node.getBoundingClientRect()
      if (reduced) {
        node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 })
      } else if (Math.abs(old.width - now.width) > 1 || Math.abs(old.left - now.left) > 1 || Math.abs(old.top - now.top) > 1) {
        node.animate(
          [
            { transformOrigin: '0 0', transform: `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})` },
            { transformOrigin: '0 0', transform: 'none' },
          ],
          { duration: 560, easing: GLIDE }
        )
      }
    })
  }, [order])

  return (
    <ul className={`grid items-start gap-5 ${tall ? 'max-w-2xl grid-cols-3' : 'grid-cols-4'}`} aria-label={`Pictures of ${name}`}>
      {order.map((id, position) => {
        const shot = shots[id]
        const large = position === 0
        const picture = (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" className="h-auto w-full rounded-xl ring-1 ring-ink/10" />
        )
        return (
          <li
            key={id}
            ref={(node) => {
              if (node) nodes.current.set(id, node)
              else nodes.current.delete(id)
            }}
            style={{ zIndex: large ? 2 : 1 }}
            className={`relative ${large ? (tall ? 'col-span-2 row-span-3' : 'col-span-4 row-span-3 md:col-span-3') : tall ? 'col-span-1' : 'col-span-2 md:col-span-1'}`}
          >
            <button
              type="button"
              className="block w-full cursor-pointer rounded-xl aria-[pressed=true]:cursor-default"
              aria-pressed={large}
              onClick={() => (large ? undefined : bring(position))}
            >
              {picture}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
