import type { Metadata } from 'next'
import { SmartLink } from '@/components/ui/Glide'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="page py-24">
      <h1 className="text-display">There is nothing at this address</h1>
      <p className="mt-5 max-w-read text-lead">The page may have moved when this site was rebuilt.</p>
      <p className="mt-8 flex flex-wrap gap-2">
        <SmartLink href="/" className="button">Home page</SmartLink>
        <SmartLink href="/projects" className="button button-quiet">All projects</SmartLink>
      </p>
    </div>
  )
}
