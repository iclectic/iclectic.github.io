import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GlideLink } from '@/components/ui/Glide'
import JsonLd from '@/components/ui/JsonLd'
import Moved from '@/components/ui/Moved'
import Cover from '@/components/work/Cover'
import Pictures from '@/components/work/Pictures'
import { getProject, storyProjects } from '@/data/projects'
import { oldProjects } from '@/data/redirects'
import { createMetadata, movedMetadata } from '@/lib/seo'
import { projectData } from '@/lib/structuredData'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return [...storyProjects.map((project) => project.slug), ...Object.keys(oldProjects)].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (oldProjects[slug]) return movedMetadata(oldProjects[slug])
  const project = getProject(slug)
  if (!project) return {}
  return createMetadata({ title: project.name, description: project.line, path: `/projects/${slug}` })
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  if (oldProjects[slug]) return <Moved to={oldProjects[slug]} />

  const project = getProject(slug)
  if (!project?.story) notFound()
  const { story } = project
  const next = storyProjects[(storyProjects.indexOf(project) + 1) % storyProjects.length]
  const shots = [...(project.cover.kind === 'shot' ? [project.cover.shot] : []), ...(project.shots ?? [])]

  return (
    <article>
      <JsonLd data={projectData(project)} />
      <div className="page grid items-center gap-10 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-10">
        <div data-glide-cover style={{ viewTransitionName: 'glide' }} className="aspect-[4/3] overflow-hidden rounded-2xl">
          <Cover cover={project.cover} eager />
        </div>
        <div>
          <h1 className="text-display">{project.name}</h1>
          <p className="mt-5 text-lead">{project.line}</p>
          <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-small">
            <dt className="text-soft">Status</dt>
            <dd className="font-medium">{project.status}</dd>
            <dt className="text-soft">Built with</dt>
            <dd className="font-medium">{project.stack.join(', ')}</dd>
          </dl>
          <p className="mt-8 flex flex-wrap gap-2">
            <a className="button" href={project.repo}>Source code</a>
            {project.links?.map((link) => (
              <a key={link.href} className="button button-quiet" href={link.href}>{link.label}</a>
            ))}
          </p>
        </div>
      </div>

      <div className="page mt-20 grid gap-x-16 gap-y-12 md:mt-28 lg:grid-cols-2">
        <section className="rise">
          <h2 className="text-title">Why it exists</h2>
          <p className="mt-4 max-w-read text-lead">{story.problem}</p>
        </section>
        <section className="rise lg:mt-24">
          <h2 className="text-title">How it works</h2>
          <p className="mt-4 max-w-read text-lead">{story.approach}</p>
        </section>
      </div>

      {shots.length > 1 ? (
        <section className="page mt-20 md:mt-28" aria-label="Pictures">
          <Pictures shots={shots} name={project.name} />
          <p className="mt-4 text-small text-soft">Choose a smaller picture to bring it forward.</p>
        </section>
      ) : null}

      <section className="page mt-20 md:mt-28">
        <h2 className="text-title">What I decided</h2>
        <dl className="mt-8 max-w-4xl divide-y divide-line border-y border-line">
          {story.decisions.map((decision) => (
            <div key={decision.title} className="grid gap-2 py-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
              <dt className="text-heading">{decision.title}</dt>
              <dd className="max-w-read">{decision.text}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-16 text-title">Where it stands</h2>
        <p className="mt-4 max-w-read text-lead">{story.now}</p>
      </section>

      <nav className="page mt-24" aria-label="Next project">
        <GlideLink href={`/projects/${next.slug}`} className="lift group grid items-center gap-6 sm:grid-cols-[14rem_1fr]">
          <span data-glide className="block aspect-[4/3] overflow-hidden rounded-xl">
            <Cover cover={next.cover} />
          </span>
          <span>
            <span className="block text-soft">Next project</span>
            <span className="block text-title group-hover:underline group-hover:underline-offset-4">{next.name}</span>
          </span>
        </GlideLink>
      </nav>
    </article>
  )
}
