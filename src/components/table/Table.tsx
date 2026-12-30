'use client'

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { SmartLink, useGlide } from '@/components/ui/Glide'
import { groups, things, type Thing } from '@/data/things'
import { placeByDate, placeByKind, placeOpen, restingScale, type Arrangement, type Place, type Size } from '@/lib/arrange'
import styles from './Table.module.css'
import ThingFace from './ThingFace'

const arrangements: { id: Arrangement; label: string }[] = [
  { id: 'scatter', label: 'Scattered' },
  { id: 'kind', label: 'By kind' },
  { id: 'date', label: 'By date' },
]

interface Opened {
  id: string
  /** The object that has just left, and the way it went. */
  left: string | null
  direction: 1 | -1
}

interface Grab {
  id: string
  pointer: number
  startX: number
  startY: number
  fromX: number
  fromY: number
  x: number
  y: number
  vx: number
  vy: number
  time: number
  moved: boolean
}

const PHONE = 820
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high)

/** The page in the menu that each object belongs to. Pointing at one lifts the other. */
function topicOf(thing: Thing) {
  if (thing.id === 'ibim') return 'about'
  return thing.group === 'people' ? 'community' : thing.group === 'stage' ? 'speaking' : 'work'
}

function thingAfter(id: string, step: 1 | -1): Thing {
  const index = things.findIndex((thing) => thing.id === id)
  return things[(index + step + things.length) % things.length]
}

export default function Table({ children }: { children: React.ReactNode }) {
  const [arrangement, setArrangement] = useState<Arrangement>('scatter')
  const [opened, setOpened] = useState<Opened | null>(null)
  const [moved, setMoved] = useState<Record<string, { x: number; y: number }>>({})
  const [size, setSize] = useState<Size | null>(null)
  /** An object waiting off the edge, about to slide in. */
  const [entering, setEntering] = useState<string | null>(null)

  const stage = useRef<HTMLUListElement>(null)
  const items = useRef(new Map<string, HTMLLIElement>())
  const detail = useRef<HTMLDivElement>(null)
  const grab = useRef<Grab | null>(null)
  const suppressClick = useRef(false)
  const top = useRef(1)
  const go = useGlide()

  useEffect(() => {
    const node = stage.current
    if (!node) return
    const observer = new ResizeObserver(() => setSize({ width: node.clientWidth, height: node.clientHeight }))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const phone = size ? size.width < PHONE : false

  const places = useMemo(() => {
    if (!size || arrangement === 'scatter') return null
    return arrangement === 'date'
      ? placeByDate(things, size, phone)
      : placeByKind(things, groups.map((group) => group.id), size, phone)
  }, [arrangement, phone, size])

  // Put the next object just off the edge without a transition, then let it slide in.
  useBrowserLayoutEffect(() => {
    if (!entering) return
    items.current.get(entering)?.getBoundingClientRect()
    setEntering(null)
  }, [entering])

  const openedId = opened?.id ?? null
  useEffect(() => {
    if (openedId) detail.current?.focus({ preventScroll: true })
  }, [openedId])

  const open = useCallback(
    (id: string) => {
      setOpened({ id, left: null, direction: 1 })
      if (stage.current && stage.current.clientWidth < PHONE) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: stage.current.getBoundingClientRect().top + window.scrollY, behavior: reduced ? 'auto' : 'smooth' })
      }
    },
    []
  )

  const close = useCallback(() => {
    if (!opened) return
    setOpened(null)
    const button = items.current.get(opened.id)?.querySelector('button')
    // The button is usable again once the panel has gone.
    requestAnimationFrame(() => button?.focus({ preventScroll: true }))
  }, [opened])

  const step = useCallback(
    (direction: 1 | -1) => {
      if (!opened) return
      const next = thingAfter(opened.id, direction)
      setEntering(next.id)
      setOpened({ id: next.id, left: opened.id, direction })
    },
    [opened]
  )

  useEffect(() => {
    if (!opened) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, opened, step])

  function picture(id: string) {
    return items.current.get(id)?.querySelector<HTMLElement>('button > span') ?? null
  }

  function arrange(next: Arrangement) {
    setOpened(null)
    setArrangement(next)
    setMoved({})
  }

  // Dragging is for a mouse or pen. On a touch screen the same movement must scroll the page.
  function onPointerDown(event: PointerEvent<HTMLButtonElement>, id: string) {
    suppressClick.current = false
    if (event.pointerType === 'touch' || event.button !== 0 || opened || arrangement !== 'scatter') return
    const node = items.current.get(id)
    if (!node) return
    const now = new DOMMatrixReadOnly(getComputedStyle(node).transform)
    grab.current = {
      id, pointer: event.pointerId, startX: event.clientX, startY: event.clientY,
      fromX: now.m41, fromY: now.m42, x: now.m41, y: now.m42, vx: 0, vy: 0, time: event.timeStamp, moved: false,
    }
    node.style.zIndex = String(++top.current)
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const held = grab.current
    if (!held || held.pointer !== event.pointerId) return
    const node = items.current.get(held.id)
    if (!node) return
    const x = held.fromX + event.clientX - held.startX
    const y = held.fromY + event.clientY - held.startY
    if (!held.moved) {
      if (Math.hypot(x - held.fromX, y - held.fromY) < 5) return
      held.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
      node.dataset.held = ''
    }
    const elapsed = Math.max(event.timeStamp - held.time, 8)
    held.vx = (x - held.x) / elapsed
    held.vy = (y - held.y) / elapsed
    held.x = x
    held.y = y
    held.time = event.timeStamp
    node.style.transform = `translate(${x}px, ${y}px)`
  }

  function onPointerEnd(event: PointerEvent<HTMLButtonElement>) {
    const held = grab.current
    grab.current = null
    if (!held?.moved || !size) return
    const node = items.current.get(held.id)
    if (!node) return
    suppressClick.current = true
    delete node.dataset.held

    // A flick carries on a little. A hand that has stopped does not throw.
    const thrown = event.type === 'pointerup' && event.timeStamp - held.time < 50 ? 170 : 0
    const anchorX = node.offsetLeft
    const anchorY = node.offsetTop
    const x = clamp(anchorX + held.x + held.vx * thrown, 30, size.width - 30) - anchorX
    const y = clamp(anchorY + held.y + held.vy * thrown, 30, size.height - 90) - anchorY
    node.style.transform = `translate(${x}px, ${y}px)`
    setMoved((current) => ({ ...current, [held.id]: { x, y } }))
  }

  function look(thing: Thing, index: number) {
    const anchorX = size ? ((phone ? thing.small[0] : thing.at[0]) / 100) * size.width : 0
    const anchorY = size ? ((phone ? thing.small[1] : thing.at[1]) / 100) * size.height : 0
    const restScale = phone ? thing.small[2] : size ? restingScale(size.width) : 1
    let place: Place | null = places?.get(thing.id) ?? null
    let tilt = place ? 0 : thing.at[2]
    let away = false
    const isOpen = opened?.id === thing.id

    if (size && opened) {
      const target = placeOpen(thing, size, phone)
      if (isOpen) {
        place = entering === thing.id ? { ...target, x: opened.direction > 0 ? size.width * 1.4 : -size.width * 0.5 } : target
        tilt = 0
      } else if (opened.left === thing.id) {
        place = { ...target, x: opened.direction > 0 ? -size.width * 0.5 : size.width * 1.4 }
        tilt = 0
        away = true
      } else {
        // Everything else drifts outwards from the middle and fades.
        const from = place ?? { x: anchorX, y: anchorY, scale: restScale }
        const dx = from.x - size.width / 2
        const dy = from.y - size.height / 2
        place = { x: from.x + dx * 0.22, y: from.y + dy * 0.22, scale: from.scale * 0.92 }
        away = true
      }
    }

    const offset = place ? { x: place.x - anchorX, y: place.y - anchorY } : moved[thing.id] ?? { x: 0, y: 0 }
    const scale = place?.scale ?? restScale
    // Uneven, shrinking gaps so a rearrangement reads as one wave.
    const wait = !opened && places ? Math.round(Math.sqrt(index) * 38) : 0

    return {
      away,
      isOpen,
      caption: Boolean(places && !opened && !(phone && arrangement === 'kind')),
      captionStyle: { transform: `translate(-50%, ${(thing.h * scale) / 2 + 8}px)` },
      item: size ? { transform: `translate(${offset.x}px, ${offset.y}px)`, transitionDelay: wait ? `${wait}ms` : undefined } : {},
      face: size ? { transform: `rotate(${tilt}deg) scale(${scale})`, transitionDelay: wait ? `${wait}ms` : undefined } : {},
    }
  }

  const current = opened ? things.find((thing) => thing.id === opened.id) : null

  return (
    <section className={styles.table} aria-label="Introduction">
      <div className={styles.intro} data-away={!phone && (opened || places) ? '' : undefined}>
        {children}
      </div>

      <div className="relative">
        {groups.map((group, index) => {
          const usable = size ? size.height - 84 : 0
          const style: CSSProperties | undefined = !size
            ? undefined
            : phone
              ? { transform: `translate(16px, ${(usable / groups.length) * index + 6}px)` }
              : { transform: `translate(${48 + ((size.width - 96) / groups.length) * (index + 0.5)}px, 18px) translateX(-50%)` }
          return (
            <p key={group.id} aria-hidden="true" className={styles.groupLabel} style={style} data-shown={arrangement === 'kind' && !opened ? '' : undefined}>
              {group.label}
            </p>
          )
        })}

        <ul ref={stage} className={styles.stage} aria-label="Things I have made and places I have been">
          {things.map((thing, index) => {
            const state = look(thing, index)
            return (
              <li
                key={thing.id}
                ref={(node) => {
                  if (node) items.current.set(thing.id, node)
                  else items.current.delete(thing.id)
                }}
                className={styles.thing}
                data-away={state.away ? '' : undefined}
                data-topic={topicOf(thing)}
                data-open={state.isOpen ? '' : undefined}
                data-jump={entering === thing.id ? '' : undefined}
                style={
                  {
                    '--dx': thing.at[0],
                    '--dy': thing.at[1],
                    '--px': thing.small[0],
                    '--py': thing.small[1],
                    '--ps': thing.small[2],
                    '--tilt': `${thing.at[2]}deg`,
                    ...state.item,
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  className={styles.face}
                  style={{ '--w': thing.w, '--h': thing.h, '--delay': `${Math.round(Math.sqrt(index) * 110)}ms`, ...state.face } as CSSProperties}
                  aria-expanded={state.isOpen}
                  tabIndex={state.isOpen ? -1 : undefined}
                  onPointerDown={(event) => onPointerDown(event, thing.id)}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerEnd}
                  onPointerCancel={onPointerEnd}
                  onClick={() => {
                    if (suppressClick.current) {
                      suppressClick.current = false
                      return
                    }
                    if (state.isOpen) {
                      const href = thing.links[0].href
                      if (href.startsWith('/')) go(href, picture(thing.id))
                      return
                    }
                    open(thing.id)
                  }}
                >
                  <span className={styles.settle}>
                    <ThingFace thing={thing} />
                  </span>
                  {/* Added to any text on the object, so the spoken name matches what is visible. */}
                  <span className="sr-only"> Open {thing.name}</span>
                </button>
                <span aria-hidden="true" className={styles.caption} style={state.captionStyle} data-shown={state.caption ? '' : undefined}>
                  {arrangement === 'date' ? thing.dateLabel : thing.name}
                </span>
              </li>
            )
          })}
        </ul>

        {current && opened ? (
          <div ref={detail} tabIndex={-1} role="region" aria-labelledby="thing-title" className={styles.detail}>
            <div key={current.id} className={styles.detailText} style={{ '--from': opened.direction } as CSSProperties}>
              <h2 id="thing-title" className="text-title">
                {current.name}
              </h2>
              <p className="mt-2 text-small font-medium">{current.meta}</p>
              <p className="mt-4 text-base md:mt-5 md:text-lead">{current.text}</p>
              <p className="mt-5 flex flex-wrap gap-2 md:mt-7">
                {current.links.map((link, index) => (
                  <SmartLink key={link.href} href={link.href} picture={() => (link.href.startsWith('/projects/') ? picture(current.id) : null)} className={`button ${index ? 'button-quiet' : ''}`}>
                    {link.label}
                  </SmartLink>
                ))}
              </p>
            </div>
          </div>
        ) : null}

        <div className={styles.toolbar} role="group" aria-label={current ? 'Move between things' : 'Arrange the table'}>
          {current ? (
            <>
              <button type="button" className="pill" onClick={() => step(-1)}>Back</button>
              <button type="button" className="pill" onClick={() => step(1)}>Next</button>
              <button type="button" className="pill whitespace-nowrap bg-ink !text-ground hover:!bg-ink" onClick={close}>Put it down</button>
            </>
          ) : (
            arrangements.map((option) => (
              <button key={option.id} type="button" className="pill whitespace-nowrap" aria-pressed={arrangement === option.id} onClick={() => arrange(option.id)}>
                {option.label}
              </button>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
