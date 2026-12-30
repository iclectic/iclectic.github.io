import type { Metadata } from 'next'
import { site } from '@/data/site'

interface PageMeta {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
}

/** The export serves folders, so canonical addresses end with a slash. */
export function pageUrl(path: string) {
  const [page, hash] = path.split('#')
  const clean = page === '/' || page.endsWith('/') ? page : `${page}/`
  return new URL(hash ? `${clean}#${hash}` : clean, site.url).toString()
}

export function createMetadata({ title, description, path, image = '/og.png', type = 'website' }: PageMeta): Metadata {
  const url = pageUrl(path)
  const social = path === '/' ? title : `${title} | ${site.name}`
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: url, types: { 'application/rss+xml': '/rss.xml', 'application/atom+xml': '/atom.xml' } },
    openGraph: { type, url, siteName: site.name, locale: 'en_GB', title: social, description, images: [{ url: image }] },
    twitter: { card: 'summary_large_image', title: social, description, images: [image] },
  }
}

export function movedMetadata(to: string | undefined): Metadata {
  return {
    title: 'This page has moved',
    robots: { index: false, follow: true },
    alternates: to ? { canonical: pageUrl(to) } : undefined,
  }
}
