import Link from 'next/link'

/** Sends an old address to its new one. The link is there if the refresh is blocked. */
export default function Moved({ to }: { to: string }) {
  return (
    <div className="page py-24">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <h1 className="text-title">This page has moved</h1>
      <p className="mt-4">
        <Link className="link" href={to}>
          Continue to the new page
        </Link>
      </p>
    </div>
  )
}
