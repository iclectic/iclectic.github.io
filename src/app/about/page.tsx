import { GlideLink } from '@/components/ui/Glide'
import JsonLd from '@/components/ui/JsonLd'
import { capabilities, education, now } from '@/data/record'
import { createMetadata } from '@/lib/seo'
import { personData } from '@/lib/structuredData'

export const metadata = createMetadata({
  title: 'About',
  description: 'About Ibim Braide, a software engineer and developer community organiser in Birmingham, United Kingdom.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <JsonLd data={personData()} />
      <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-20">
        <div>
          <h1 className="text-display">Hello, I am Ibim</h1>
          <div className="mt-8 max-w-read space-y-5 text-lead">
            <p>
              I am also known as Tubo-Ibim Braide. I am a software engineer and developer community organiser in
              Birmingham, United Kingdom.
            </p>
            <p>
              The problems that hold my attention are the ones that pass a demonstration and fail on a train. A slow response arrives after a newer one. A button is pressed twice. A screen insists that a payment
              succeeded when it did not. Much of what I build tries to catch those moments, or to make them visible.
            </p>
            <p>
              I also organise Flutter Birmingham, Golang Birmingham and Brum.js, because I learn a great deal from people
              explaining what they have built, and what went wrong.
            </p>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/profile/ibim-braide.webp" width={400} height={400} alt="Ibim Braide" className="aspect-square w-full max-w-xs rotate-2 border-[10px] border-b-[34px] border-white object-cover shadow-[0_14px_30px_-14px_rgb(14_32_46/0.5)] lg:mt-10" />
      </div>

      <section id="now" className="mt-28 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="text-title">At the moment</h2>
          <p className="mt-2 text-small text-soft">Last confirmed {now.reviewed}.</p>
        </div>
        <ul className="space-y-4 text-lead">
          {now.items.map((item) => (
            <li key={item.verb}><strong className="font-semibold">{item.verb}</strong> {item.text}</li>
          ))}
        </ul>
      </section>

      <section className="mt-24 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-title">How I use coding agents</h2>
        <div className="max-w-read space-y-4">
          <p>
            Coding agents write a substantial share of the code in my repositories, and the commit history shows it. My
            part is to decide what is worth building, set the architecture and the boundaries, and judge whether the
            result is good enough to keep.
          </p>
          <p>
            I treat it as an engineering question. An agent is only useful when its limits are written down and its work
            can be checked. This site is maintained in the same way.
          </p>
        </div>
      </section>

      <section className="mt-24 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-title">What I work with</h2>
        <dl className="divide-y divide-line border-y border-line">
          {capabilities.map((item) => (
            <div key={item.area} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr]">
              <dt className="font-semibold">{item.area}</dt>
              <dd>{item.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-24 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-title">Education</h2>
        <div>
          <ul className="space-y-3">
            {education.map((item) => (
              <li key={item.award}><strong className="font-semibold">{item.award}</strong>, {item.place}</li>
            ))}
          </ul>
          <p className="mt-6"><GlideLink href="/cv" className="link font-semibold">Read my CV</GlideLink></p>
        </div>
      </section>
    </div>
  )
}
