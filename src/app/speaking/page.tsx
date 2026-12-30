import { GlideLink } from '@/components/ui/Glide'
import { paper, talks } from '@/data/record'
import { longDate } from '@/lib/format'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Speaking and research',
  description: 'Talks by Ibim Braide on state and application correctness in Flutter, and a research paper on ethics and AI.',
  path: '/speaking',
})

const tints = ['tint-yellow', 'tint-red', 'tint-blue']

export default function SpeakingPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <h1 className="max-w-[14ch] text-display">Talks about state, without the headache</h1>
      <p className="mt-6 max-w-read text-lead">
        I speak about how applications hold on to the truth, and where they lose it. These are the talks I have given.
      </p>

      <ol className="mt-16 space-y-6">
        {talks.map((talk, index) => (
          <li key={talk.id} className={`rise grid overflow-hidden rounded-2xl text-[#0e202e] md:grid-cols-[1fr_17rem] ${tints[index % tints.length]}`}>
            <div className="p-7 md:p-10">
              <h2 className="max-w-[24ch] text-title">{talk.title}</h2>
              <p className="mt-4 max-w-[56ch]">{talk.summary}</p>
              <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {talk.sources.map((source) => (
                  <a key={source.href} href={source.href} className="font-semibold underline underline-offset-4">{source.label}</a>
                ))}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 border-t-2 border-dashed border-[#0e202e]/40 p-7 md:border-l-2 md:border-t-0 md:p-10">
              <p className="text-heading">
                {talk.event}
                <span className="block text-base font-normal tracking-normal">{talk.place}</span>
              </p>
              <p>
                <time dateTime={talk.date} className="font-semibold">{longDate(talk.date)}</time>
                {talk.with ? <span className="block text-small">With {talk.with}</span> : null}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-28 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="text-title">Research</h2>
        <div>
          <h3 className="text-heading">
            <a href={paper.href} className="link">{paper.title}</a>
          </h3>
          <p className="mt-3 max-w-read">{paper.summary}</p>
          <p className="mt-3 max-w-read text-small text-soft">
            Posted on <time dateTime={paper.date}>{longDate(paper.date)}</time>. {paper.note}
          </p>
        </div>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="text-title">Invite me</h2>
        <div>
          <p className="max-w-read">
            I am happy to speak at meetups, universities and conferences about state, race conditions, and how to tell
            whether an application is right.
          </p>
          <p className="mt-6">
            <GlideLink href="/contact" className="button">Get in touch</GlideLink>
          </p>
        </div>
      </section>
    </div>
  )
}
