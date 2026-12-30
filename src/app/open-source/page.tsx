import { GlideLink } from '@/components/ui/Glide'
import { contributions } from '@/data/record'
import { site } from '@/data/site'
import { shortDate } from '@/lib/format'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Open source',
  description: 'Pull requests by Ibim Braide that were merged into projects other people maintain, including Astro, Prefect and Vitest.',
  path: '/open-source',
})

export default function OpenSourcePage() {
  return (
    <div className="page pt-14 md:pt-20">
      <h1 className="max-w-[16ch] text-display">Merged into other people&rsquo;s projects</h1>
      <p className="mt-6 max-w-read text-lead">
        Every pull request here was reviewed and merged by the maintainers of a project I do not own. Some change how the
        software behaves. Others are small, and I say so.
      </p>

      <ul className="mt-16 divide-y divide-line border-y border-line">
        {contributions.map((item) => (
          <li key={item.href} className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[14rem_1fr_8rem]">
            <h2 className="text-heading">{item.project}</h2>
            <div>
              <p className="max-w-read">{item.summary}</p>
              <a href={item.href} className="link mt-1 inline-block py-0.5 text-small font-semibold">
                {item.project} pull request {item.number}
              </a>
            </div>
            <p className="text-small text-soft md:text-right">
              <time dateTime={item.merged}>{shortDate(item.merged)}</time>
              <span className="block">{item.kind}</span>
            </p>
          </li>
        ))}
      </ul>

      <section className="mt-24 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="text-title">My own repositories</h2>
        <div>
          <p className="max-w-read">
            Most of my own tools and applications are public too, including the StateFence package for Dart and Flutter.
          </p>
          <p className="mt-6 flex flex-wrap gap-2">
            <GlideLink href="/projects" className="button">See the work</GlideLink>
            <a href={site.links.github} className="button button-quiet">GitHub profile</a>
          </p>
        </div>
      </section>
    </div>
  )
}
