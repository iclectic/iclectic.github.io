// Checks the static export in out/: internal links, anchors, images, page basics and private files.
import fs from 'node:fs'
import path from 'node:path'

const out = path.resolve('out')
const problems = []

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

if (!fs.existsSync(out)) {
  console.error('There is no out/ folder. Run "npm run export" first.')
  process.exit(1)
}

const files = walk(out)
const pages = files.filter((file) => file.endsWith('.html'))
const read = (file) => fs.readFileSync(file, 'utf8')

function resolve(address) {
  const clean = decodeURIComponent(address.split(/[?#]/)[0])
  const target = path.join(out, clean)
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return target
  const index = path.join(target, 'index.html')
  return fs.existsSync(index) ? index : null
}

for (const page of pages) {
  const html = read(page)
  const name = path.relative(out, page)
  const moved = html.includes('http-equiv="refresh"')

  for (const [, address] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (address.startsWith('//')) continue
    const target = resolve(address)
    if (!target) problems.push(`${name}: ${address} does not exist`)
    const anchor = address.split('#')[1]
    if (target && anchor && !read(target).includes(`id="${anchor}"`)) problems.push(`${name}: ${address} has no such anchor`)
  }

  if (moved || name === '_not-found/index.html' || name === '404.html' || name === '404/index.html') continue
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${name}: expected one h1`)
  if (!/<meta name="description" content="[^"]{40,}"/.test(html)) problems.push(`${name}: description is missing or short`)
  if (!html.includes('rel="canonical"')) problems.push(`${name}: canonical address is missing`)
  if (/<img(?![^>]*\balt=)/.test(html)) problems.push(`${name}: an image has no alt attribute`)
}

for (const file of files) {
  if (/\.pdf$/i.test(file)) problems.push(`${path.relative(out, file)}: documents need approval before they are published`)
}

if (problems.length) {
  console.error([...new Set(problems)].join('\n'))
  process.exit(1)
}
console.log(`${pages.length} pages checked. Links, anchors, images and page basics are fine.`)
