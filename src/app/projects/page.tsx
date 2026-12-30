import ProjectList from '@/components/work/ProjectList'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Work',
  description: 'Developer tools and applications by Ibim Braide, each with its current status and its source code.',
  path: '/projects',
})

export default function ProjectsPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <h1 className="max-w-[16ch] text-display">Tools and applications</h1>
      <p className="mb-10 mt-6 max-w-read text-lead">
        I build tools that help other developers understand their own code, and applications for web, mobile and
        desktop. Each one says exactly how far along it is.
      </p>
      <ProjectList />
    </div>
  )
}
