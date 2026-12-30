import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import MDXContent from '@/components/mdx/MDXContent'
import { GlideLink } from '@/components/ui/Glide'
import JsonLd from '@/components/ui/JsonLd'
import Moved from '@/components/ui/Moved'
import { oldWriting } from '@/data/redirects'
import { longDate } from '@/lib/format'
import { getAllSlugs, getContentBySlug } from '@/lib/mdx'
import { createMetadata, movedMetadata } from '@/lib/seo'
import { articleData } from '@/lib/structuredData'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return [...getAllSlugs('writing'), ...Object.keys(oldWriting)].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (oldWriting[slug]) return movedMetadata(oldWriting[slug])
  const article = getContentBySlug('writing', slug)
  if (!article) return {}
  const { title, description, image } = article.frontMatter
  return createMetadata({ title, description, image, path: `/writing/${slug}`, type: 'article' })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  if (oldWriting[slug]) return <Moved to={oldWriting[slug]} />
  const article = getContentBySlug('writing', slug)
  if (!article) notFound()
  const { title, description, date, image } = article.frontMatter

  return (
    <article className="page pt-14 md:pt-20">
      <JsonLd data={articleData({ title, description, date, image, path: `/writing/${slug}` })} />
      <h1 className="max-w-[20ch] text-display">{title}</h1>
      <p className="mt-6 max-w-read text-lead">{description}</p>
      <p className="mt-4 text-small text-soft">
        <time dateTime={date}>{longDate(date)}</time>, {article.readingTime}
      </p>
      <div className="prose-site mt-14">
        <MDXContent source={article.content} />
      </div>
      <p className="mt-16"><GlideLink href="/writing" className="link font-semibold">All writing</GlideLink></p>
    </article>
  )
}
