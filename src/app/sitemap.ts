import type { MetadataRoute } from 'next'
import { storyProjects } from '@/data/projects'
import { getAllWriting } from '@/lib/mdx'
import { pageUrl } from '@/lib/seo'

export const dynamic = 'force-static'

const pages = ['/', '/projects', '/speaking', '/community', '/open-source', '/writing', '/about', '/cv', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: pageUrl(path) })),
    ...storyProjects.map((project) => ({ url: pageUrl(`/projects/${project.slug}`) })),
    ...getAllWriting().map((article) => ({
      url: pageUrl(`/writing/${article.slug}`),
      lastModified: new Date(article.frontMatter.date),
    })),
  ]
}
