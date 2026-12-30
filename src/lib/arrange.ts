/**
 * Works out where each object on the table goes.
 * Pure functions, so the layouts can be tested without a browser.
 */
export type Arrangement = 'scatter' | 'kind' | 'date'

export interface Item {
  id: string
  group: string
  date: string | null
  w: number
  h: number
}

export interface Place {
  /** Centre of the object, in pixels from the top left of the table. */
  x: number
  y: number
  scale: number
}

export interface Size {
  width: number
  height: number
}

/** The toolbar covers the bottom of the table. */
const TOOLBAR = 84
const CAPTION = 26

function fit(item: Item, width: number, height: number) {
  return Math.min(width / item.w, height / item.h, 1)
}

/** Oldest first. Things that are ongoing come last. */
export function byDate<T extends Pick<Item, 'date'>>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'))
}

export function placeByDate(items: Item[], size: Size, phone: boolean): Map<string, Place> {
  const columns = phone ? 3 : 5
  const sorted = byDate(items)
  const rows = Math.ceil(sorted.length / columns)
  const margin = phone ? 8 : 48
  const cellW = (size.width - margin * 2) / columns
  const cellH = (size.height - TOOLBAR - 16) / rows
  return new Map(
    sorted.map((item, index) => [
      item.id,
      {
        x: margin + cellW * ((index % columns) + 0.5),
        y: 16 + cellH * Math.floor(index / columns) + (cellH - CAPTION) / 2,
        scale: fit(item, cellW * 0.8, cellH - CAPTION - 22),
      },
    ])
  )
}

export function placeByKind(items: Item[], groups: string[], size: Size, phone: boolean): Map<string, Place> {
  const places = new Map<string, Place>()
  const label = phone ? 30 : 64
  const usable = size.height - TOOLBAR

  groups.forEach((group, groupIndex) => {
    const members = items.filter((item) => item.group === group)

    if (phone) {
      const rowH = usable / groups.length
      const cellW = (size.width - 16) / members.length
      members.forEach((item, index) =>
        places.set(item.id, {
          x: 8 + cellW * (index + 0.5),
          y: rowH * groupIndex + label + (rowH - label) / 2,
          scale: fit(item, cellW * 0.86, rowH - label - 8),
        })
      )
      return
    }

    const margin = 48
    const columnW = (size.width - margin * 2) / groups.length
    const rows = Math.ceil(members.length / 2)
    const cellW = columnW / 2
    const cellH = (usable - label) / rows
    members.forEach((item, index) => {
      const alone = index === members.length - 1 && members.length % 2 === 1
      places.set(item.id, {
        x: margin + columnW * groupIndex + (alone ? cellW : cellW * ((index % 2) + 0.5)),
        y: label + cellH * Math.floor(index / 2) + (cellH - CAPTION) / 2,
        scale: fit(item, cellW * 0.84, cellH - CAPTION - 20),
      })
    })
  })

  return places
}

/** Where an object goes when it is opened: large, on the left, or on top on a phone. */
export function placeOpen(item: Pick<Item, 'w' | 'h'>, size: Size, phone: boolean): Place {
  if (phone) {
    const height = size.height * 0.46
    return {
      x: size.width / 2,
      y: height / 2 + 12,
      scale: Math.min((size.width * 0.82) / item.w, (height - 24) / item.h, 2.4),
    }
  }
  return {
    x: size.width * 0.29,
    y: (size.height - TOOLBAR * 0.4) / 2,
    scale: Math.min((size.width * 0.43) / item.w, (size.height - TOOLBAR) * 0.88 / item.h, 2.9),
  }
}

/** Objects are smaller on a narrower table. Table.module.css uses the same steps. */
export function restingScale(width: number) {
  if (width >= 1320) return 1
  return width >= 1080 ? 0.84 : 0.64
}
