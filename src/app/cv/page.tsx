import { GlideLink } from '@/components/ui/Glide'
import { projects } from '@/data/projects'
import { capabilities, communities, contributions, earlierRoles, education, paper, talks } from '@/data/record'
import { site } from '@/data/site'
import { shortDate } from '@/lib/format'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'CV',
  description: 'The CV of Ibim Braide: software, communities, talks, open source, education and earlier roles.',
  path: '/cv',
})

const selected = ['state-fence', 'flutter-state-visualiser', 'flutter-what-if', 'textara', 'flashhh', 'verimundi']

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 lg:grid-cols-[1fr_2.4fr]">
      <h2 className="text-heading">{title}</h2>
      <div className="max-w-3xl">{children}</div>
    </section>
  )
}

export default function CVPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <h1 className="text-display">{site.name}</h1>
      <p className="mt-4 text-lead">{site.role}, {site.location}</p>
      <p className="no-print mb-14 mt-6 text-small text-soft">
        This page prints cleanly. For anything else, please <GlideLink href="/contact" className="link">get in touch</GlideLink>.
      </p>

      <Row title="Software">
        <ul className="space-y-4">
          {projects.filter((project) => selected.includes(project.slug)).map((project) => (
            <li key={project.slug}>
              <GlideLink href={`/projects/${project.slug}`} className="link font-semibold">{project.name}</GlideLink>
              <span className="text-soft">, {project.status}</span>
              <p>{project.line}</p>
            </li>
          ))}
        </ul>
      </Row>
      <Row title="Communities">
        <ul className="space-y-4">
          {communities.map((item) => (
            <li key={item.id}><strong className="font-semibold">{item.name}</strong><span className="text-soft">, {item.role.toLowerCase()}</span><p>{item.about}</p></li>
          ))}
        </ul>
      </Row>
      <Row title="Talks">
        <ul className="space-y-3">
          {talks.map((talk) => (
            <li key={talk.id}><strong className="font-semibold">{talk.title}</strong><p className="text-soft">{talk.event}, {shortDate(talk.date)}</p></li>
          ))}
        </ul>
      </Row>
      <Row title="Open source">
        <p>
          Merged pull requests in {[...new Set(contributions.map((item) => item.project))].join(', ')}.{' '}
          <GlideLink href="/open-source" className="link font-semibold">See each one</GlideLink>.
        </p>
      </Row>
      <Row title="Capabilities">
        <dl className="space-y-2">
          {capabilities.map((item) => (
            <div key={item.area}><dt className="inline font-semibold">{item.area}: </dt><dd className="inline">{item.items}.</dd></div>
          ))}
        </dl>
      </Row>
      <Row title="Education and research">
        <ul className="space-y-3">
          {education.map((item) => (
            <li key={item.award}><strong className="font-semibold">{item.award}</strong>, {item.place}</li>
          ))}
          <li><a href={paper.href} className="link font-semibold">{paper.title}</a><p className="text-soft">SSRN, {shortDate(paper.date)}. {paper.note}</p></li>
        </ul>
      </Row>
      <Row title="Earlier roles">
        <ul className="space-y-3">
          {earlierRoles.map((item) => (
            <li key={item.role}><strong className="font-semibold">{item.role}</strong>, {item.place}<span className="text-soft">, {item.period}</span></li>
          ))}
        </ul>
      </Row>
    </div>
  )
}
