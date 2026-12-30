import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Moved from '@/components/ui/Moved'
import { oldPages } from '@/data/redirects'
import { movedMetadata } from '@/lib/seo'

interface Props {
  params: Promise<{ old: string[] }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(oldPages).map((path) => ({ old: path.split('/') }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { old } = await params
  return movedMetadata(oldPages[old.join('/')])
}

export default async function OldPage({ params }: Props) {
  const { old } = await params
  const to = oldPages[old.join('/')]
  if (!to) notFound()
  return <Moved to={to} />
}
