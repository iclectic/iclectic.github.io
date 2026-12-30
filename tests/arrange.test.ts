import { describe, expect, it } from 'vitest'
import { groups, things } from '@/data/things'
import { byDate, placeByDate, placeByKind, placeOpen, type Place } from '@/lib/arrange'

const sizes = [
  { width: 320, height: 740 },
  { width: 390, height: 740 },
  { width: 820, height: 620 },
  { width: 1440, height: 828 },
  { width: 2200, height: 860 },
]
const groupIds = groups.map((group) => group.id)
const TOOLBAR = 84

function boxes(places: Map<string, Place>) {
  return things.map((thing) => {
    const place = places.get(thing.id)!
    const w = (thing.w * place.scale) / 2
    const h = (thing.h * place.scale) / 2
    return { id: thing.id, left: place.x - w, right: place.x + w, top: place.y - h, bottom: place.y + h }
  })
}

describe.each(sizes)('arrangements at $width by $height', (size) => {
  const phone = size.width < 820
  it.each([
    ['date', placeByDate(things, size, phone)],
    ['kind', placeByKind(things, groupIds, size, phone)],
  ])('%s keeps every object on the table, clear of the toolbar and each other', (_, places) => {
    const all = boxes(places)
    for (const box of all) {
      expect(box.left, box.id).toBeGreaterThanOrEqual(0)
      expect(box.right, box.id).toBeLessThanOrEqual(size.width)
      expect(box.top, box.id).toBeGreaterThanOrEqual(0)
      expect(box.bottom, box.id).toBeLessThanOrEqual(size.height - TOOLBAR + 1)
    }
    for (const a of all) {
      for (const b of all) {
        if (a.id >= b.id) continue
        const apart = a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top
        expect(apart, `${a.id} and ${b.id} overlap`).toBe(true)
      }
    }
  })

  it('opens every object inside the table', () => {
    for (const thing of things) {
      const place = placeOpen(thing, size, phone)
      expect(place.x - (thing.w * place.scale) / 2, thing.id).toBeGreaterThanOrEqual(0)
      expect(place.y - (thing.h * place.scale) / 2, thing.id).toBeGreaterThanOrEqual(0)
    }
  })
})

it('orders by date with ongoing things last', () => {
  const dates = byDate(things).map((thing) => thing.date)
  const dated = dates.filter((date) => date !== null)
  expect(dated).toEqual([...dated].sort())
  expect(dates.slice(dated.length).every((date) => date === null)).toBe(true)
})
