import { MDXRemote } from 'next-mdx-remote/rsc'
import type { ComponentPropsWithoutRef } from 'react'
import { SmartLink } from '@/components/ui/Glide'

const components = {
  a: ({ href = '', children }: ComponentPropsWithoutRef<'a'>) => <SmartLink href={href}>{children}</SmartLink>,
  // Wide code scrolls, so it must be reachable with a keyboard.
  pre: (props: ComponentPropsWithoutRef<'pre'>) => <pre tabIndex={0} {...props} />,
}

export default function MDXContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />
}
