'use client'

export default function PageError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="page py-24">
      <h1 className="text-title">This page did not load properly</h1>
      <p className="mt-4 max-w-read">Try again. If it keeps happening, the home page should still work.</p>
      <p className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={reset} className="button">
          Try again
        </button>
        {/* A full page load clears whatever went wrong. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="button button-quiet">
          Home page
        </a>
      </p>
    </div>
  )
}
