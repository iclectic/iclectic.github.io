import { communities, events } from '@/data/record'
import { GlideLink } from '@/components/ui/Glide'
import { shortDate } from '@/lib/format'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Community',
  description: 'Ibim Braide is the main organiser of Flutter Birmingham, Golang Birmingham and Brum.js.',
  path: '/community',
})

const tints = ['tint-blue', 'tint-green', 'tint-yellow']

export default function CommunityPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <h1 className="max-w-[15ch] text-display">Three developer communities in one city</h1>
      <p className="mt-6 max-w-read text-lead">
        I am the main organiser of Flutter Birmingham, Golang Birmingham and Brum.js. The work is finding speakers,
        rooms and sponsors, and making sure that somebody new feels welcome.
      </p>

      <ul className="mt-20 space-y-20">
        {communities.map((community, index) => (
          <li key={community.id} className={`rise grid items-center gap-8 md:grid-cols-[18rem_1fr] md:gap-14 ${index % 2 ? 'lg:pl-40' : ''}`}>
            <div aria-hidden="true" className={`flex aspect-square w-52 items-center justify-center rounded-full p-6 text-center text-title text-[#0e202e] md:w-72 ${tints[index]}`}>
              {community.name}
            </div>
            <div>
              <h2 className="text-title">{community.name}</h2>
              <p className="mt-1 font-medium text-soft">{community.role}. {community.size}.</p>
              <p className="mt-4 max-w-[56ch] text-lead">{community.about}</p>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {community.sources.map((source) => (
                  <a key={source.href} href={source.href} className="link font-semibold">
                    {community.name} {source.label === 'Meetup' ? 'on Meetup' : 'website'}
                  </a>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-28">
        <h2 className="text-title">Events in 2026</h2>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {events.map((event) => (
            <li key={event.href} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[8rem_1.5fr_1fr]">
              <time dateTime={event.date} className="text-soft">{shortDate(event.date)}</time>
              <a href={event.href} className="link w-fit font-semibold">{event.title}</a>
              <p className="text-small text-soft">{event.community}. {event.speakers}.</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="text-title">Speak, host or sponsor</h2>
        <div>
          <p className="max-w-read">
            If you would like to give a talk, offer a room or support an event, I would be glad to hear from you.
          </p>
          <p className="mt-6"><GlideLink href="/contact" className="button">Get in touch</GlideLink></p>
        </div>
      </section>
    </div>
  )
}
