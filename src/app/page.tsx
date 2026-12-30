import Table from '@/components/table/Table'
import { GlideLink, SmartLink } from '@/components/ui/Glide'
import JsonLd from '@/components/ui/JsonLd'
import Cover from '@/components/work/Cover'
import { getProject } from '@/data/projects'
import { now, talks } from '@/data/record'
import { site } from '@/data/site'
import { shortDate } from '@/lib/format'
import { createMetadata } from '@/lib/seo'
import { personData } from '@/lib/structuredData'

export const metadata = createMetadata({ title: site.title, description: site.description, path: '/' })

const selected = [
  { slug: 'state-fence', span: 'lg:col-span-7' },
  { slug: 'flutter-state-visualiser', span: 'lg:col-span-5 lg:mt-32' },
  { slug: 'textara', span: 'lg:col-span-5' },
  { slug: 'flashhh', span: 'lg:col-span-7 lg:-mt-10' },
]

export default function HomePage() {
  return (
    <>
      <JsonLd data={personData()} />
      <Table>
        <h1 className="text-[clamp(2.25rem,1.2rem+2.9vw,3.75rem)] font-semibold leading-none tracking-[-0.035em]">
          I build applications, and tools that help developers understand their own code.
        </h1>
        <p className="mx-auto mt-5 max-w-[34ch] text-lead">
          Ibim Braide, software engineer and organiser of three developer communities in Birmingham.
        </p>
      </Table>

      <section className="page pt-24 md:pt-36">
        <p className="rise max-w-[30ch] text-title md:max-w-[36ch]">
          The problems that hold my attention are the ones that pass a demonstration and fail on a train.
        </p>
        <ul className="mt-16 grid gap-x-8 gap-y-16 lg:grid-cols-12">
          {selected.map(({ slug, span }) => {
            const project = getProject(slug)
            if (!project) return null
            return (
              <li key={slug} className={`rise ${span}`}>
                <GlideLink href={`/projects/${slug}`} className="lift group block">
                  <span data-glide className="block aspect-[4/3] overflow-hidden rounded-2xl">
                    <Cover cover={project.cover} />
                  </span>
                  <h2 className="mt-5 text-title group-hover:underline group-hover:underline-offset-4">{project.name}</h2>
                </GlideLink>
                <p className="mt-2 max-w-[48ch] text-lead">{project.line}</p>
                <p className="mt-2 text-small text-soft">{project.status}</p>
              </li>
            )
          })}
        </ul>
        <p className="mt-14">
          <GlideLink href="/projects" className="button">See all the work</GlideLink>
        </p>
      </section>

      <section className="page mt-28 grid gap-16 md:mt-40 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h2 className="text-title">Recently on stage</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {talks.map((talk) => (
              <li key={talk.id} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr]">
                <time dateTime={talk.date} className="text-soft">{shortDate(talk.date)}</time>
                <div>
                  <SmartLink href={talk.sources[0].href} className="link font-semibold">{talk.title}</SmartLink>
                  <p className="text-small text-soft">{talk.event}, {talk.place}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-title">At the moment</h2>
          <ul className="mt-6 space-y-4">
            {now.items.map((item) => (
              <li key={item.verb}>
                <strong className="font-semibold">{item.verb}</strong> {item.text}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-small text-soft">Last confirmed {now.reviewed}.</p>
        </div>
      </section>
    </>
  )
}
