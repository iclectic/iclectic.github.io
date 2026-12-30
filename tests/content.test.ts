import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { getProject, projects, storyProjects } from '@/data/projects'
import { communities, contributions, devArticles, earlierRoles, events, now, paper, talks } from '@/data/record'
import { oldPages, oldProjects, oldWriting } from '@/data/redirects'
import { things } from '@/data/things'

const root = path.resolve(__dirname, '..')

/** Words shown to visitors, with addresses left out. */
const written = JSON.stringify({ projects, talks, contributions, communities, events, now, paper, earlierRoles, things }).replace(/https?:\/\/[^"]+/g, '')

function sources(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) return sources(full)
    return /\.(ts|tsx|mdx)$/.test(entry.name) ? [full] : []
  })
}

describe('house style', () => {
  it('has no em dashes, contractions or placeholders in the content', () => {
    expect(written).not.toMatch(/\u2014/)
    expect(written).not.toMatch(/\b\w+(n['’]t|['’](re|ve|ll))\b|\b(I|it|that|there)['’](m|s|d)\b/i)
    expect(written).not.toMatch(/placeholder|lorem|\bTODO\b|\bTBC\b/i)
  })

  it('avoids inflated language', () => {
    expect(written).not.toMatch(/\b(world-class|cutting-edge|passionate|leverage|seamless|expert|thought leader|senior)\b/i)
  })

  it('has no em dashes anywhere in the site source', () => {
    const files = sources(path.join(root, 'src')).filter((file) => fs.readFileSync(file, 'utf8').includes('\u2014'))
    expect(files).toEqual([])
  })
})

describe('evidence', () => {
  it('gives every talk, community, event and contribution a public source', () => {
    for (const item of [...talks, ...communities]) expect(item.sources.length, item.id).toBeGreaterThan(0)
    const links = [...talks, ...communities].flatMap((item) => item.sources.map((source) => source.href))
    for (const href of [...links, ...events.map((e) => e.href), ...contributions.map((c) => c.href), ...devArticles.map((a) => a.href)]) {
      expect(href).toMatch(/^https:\/\//)
    }
  })

  it('links each contribution to the pull request it names', () => {
    for (const item of contributions) expect(item.href).toMatch(new RegExp(`/pull/${item.number}$`))
  })

  it('lists dated work newest first, with real dates', () => {
    for (const list of [talks.map((t) => t.date), events.map((e) => e.date), contributions.map((c) => c.merged)]) {
      expect(list).toEqual([...list].sort().reverse())
      for (const date of list) expect(new Date(date).toISOString().slice(0, 10)).toBe(date)
    }
  })

  it('does not claim a store release', () => {
    expect(written).not.toMatch(/(available|released|live|download(ed)?) (on|in|from) (the )?(App Store|Google Play|Play Store)/i)
  })
})

describe('references', () => {
  it('uses unique slugs and gives every project a repository', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
    for (const project of projects) expect(project.repo).toMatch(/^https:\/\/github\.com\/iclectic\//)
  })

  it('has every picture on disk, with alternative text', () => {
    const shots = projects.flatMap((p) => [...(p.cover.kind === 'shot' ? [p.cover.shot] : []), ...(p.shots ?? [])])
    for (const shot of shots) {
      expect(fs.existsSync(path.join(root, 'public', shot.src)), shot.src).toBe(true)
      expect(shot.alt.length, shot.src).toBeGreaterThan(15)
    }
    for (const thing of things) {
      if (thing.look.kind === 'image') expect(fs.existsSync(path.join(root, 'public', thing.look.src)), thing.look.src).toBe(true)
    }
  })

  it('opens only project pages that exist', () => {
    const pages = things.flatMap((thing) => thing.links.map((link) => link.href)).filter((href) => href.startsWith('/projects/'))
    for (const href of pages) expect(getProject(href.replace('/projects/', ''))?.story, href).toBeDefined()
  })

  it('never redirects an address that is in use', () => {
    for (const slug of Object.keys(oldProjects)) expect(storyProjects.some((p) => p.slug === slug)).toBe(false)
    for (const slug of Object.keys(oldWriting)) expect(fs.existsSync(path.join(root, 'content/writing', `${slug}.mdx`))).toBe(false)
    for (const page of Object.keys(oldPages)) expect(fs.existsSync(path.join(root, 'src/app', page, 'page.tsx'))).toBe(false)
  })
})
