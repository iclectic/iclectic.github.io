import { communities, education } from '@/data/record'
import { site } from '@/data/site'
import { pageUrl } from './seo'

const personId = `${site.url}/#ibim`

export function personData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    image: `${site.url}/images/profile/ibim-braide.webp`,
    jobTitle: site.role,
    homeLocation: { '@type': 'Place', name: site.location },
    sameAs: [site.links.github, site.links.linkedin, site.links.dev],
    alumniOf: education.map((item) => ({ '@type': 'CollegeOrUniversity', name: item.place })),
    affiliation: communities.map((item) => ({ '@type': 'Organization', name: item.name, url: item.sources[0].href })),
  }
}

export function articleData(article: { title: string; description: string; date: string; path: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    mainEntityOfPage: pageUrl(article.path),
    image: article.image ? new URL(article.image, site.url).toString() : undefined,
    author: { '@type': 'Person', '@id': personId, name: site.name, url: site.url },
  }
}

export function projectData(project: { name: string; line: string; slug: string; repo: string; languages: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.name,
    description: project.line,
    url: pageUrl(`/projects/${project.slug}`),
    codeRepository: project.repo,
    programmingLanguage: project.languages,
    author: { '@type': 'Person', '@id': personId, name: site.name, url: site.url },
  }
}
