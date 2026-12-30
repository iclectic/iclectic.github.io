import ContactForm from '@/components/ui/ContactForm'
import { site } from '@/data/site'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Contact',
  description: 'Get in touch with Ibim Braide about software, speaking, or a community event in Birmingham.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <div className="page grid gap-14 pt-14 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div>
        <h1 className="text-display">Say hello</h1>
        <p className="mt-6 max-w-read text-lead">
          I am always happy to talk about application correctness, developer tools, or a community event that needs a
          speaker.
        </p>
        <ul className="mt-10 space-y-3 text-lead">
          <li><a href={`mailto:${site.email}`} className="link break-words">{site.email}</a></li>
          <li><a href={site.links.linkedin} className="link">LinkedIn</a></li>
          <li><a href={site.links.github} className="link">GitHub</a></li>
        </ul>
      </div>
      <ContactForm />
    </div>
  )
}
