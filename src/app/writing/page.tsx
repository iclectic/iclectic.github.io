import { SmartLink } from '@/components/ui/Glide'
import { devArticles } from '@/data/record'
import { site } from '@/data/site'
import { shortDate } from '@/lib/format'
import { getAllWriting } from '@/lib/mdx'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Writing',
  description: 'Articles by Ibim Braide on engineering practice, open source, communities and responsible AI.',
  path: '/writing',
})

export default function WritingPage() {
  const articles = [
    ...getAllWriting().map((item) => ({
      title: item.frontMatter.title,
      date: item.frontMatter.date,
      href: `/writing/${item.slug}`,
      note: item.frontMatter.description,
    })),
    ...devArticles.map((item) => ({ ...item, note: 'Published on DEV.' })),
  ].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="page pt-14 md:pt-20">
      <h1 className="text-display">Writing</h1>
      <p className="mt-6 max-w-read text-lead">
        Articles on engineering practice, open source, communities and responsible technology.
      </p>
      <ul className="mt-14 divide-y divide-line border-y border-line">
        {articles.map((article) => (
          <li key={article.href} className="grid gap-x-8 gap-y-1 py-7 md:grid-cols-[8rem_1fr]">
            <time dateTime={article.date} className="text-soft">{shortDate(article.date)}</time>
            <div>
              <h2 className="max-w-[36ch] text-heading">
                <SmartLink href={article.href} className="link">{article.title}</SmartLink>
              </h2>
              <p className="mt-2 max-w-read text-soft">{article.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <a href={site.links.dev} className="link">More on DEV</a>
        <a href="/rss.xml" className="link">RSS feed</a>
      </p>
    </div>
  )
}
