'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { GlideLink } from '@/components/ui/Glide'
import { mainNavigation, site } from '@/data/site'

const isCurrent = (href: string, pathname: string) => pathname === href || pathname.startsWith(`${href}/`)

function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Private browsing can refuse storage. The theme still changes for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} className="pill !px-3" aria-label="Switch between light and dark">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    </button>
  )
}

export default function Header() {
  const pathname = usePathname() ?? '/'
  const menu = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    menu.current?.close()
  }, [pathname])

  const onTable = pathname === '/'

  return (
    <header className={`relative z-40 ${onTable ? 'bg-table' : 'bg-ground'}`}>
      <div className="page flex h-[72px] items-center justify-between gap-4">
        <GlideLink href="/" className="text-[1.25rem] font-semibold tracking-[-0.02em]">
          {site.name}
        </GlideLink>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <GlideLink
                  href={item.href}
                  data-nav={item.label.toLowerCase()}
                  aria-current={isCurrent(item.href, pathname) ? 'page' : undefined}
                  className="pill !px-3.5 hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:decoration-2 underline-offset-[6px]"
                >
                  {item.label}
                </GlideLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="pill md:hidden"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => {
              menu.current?.showModal()
              setOpen(true)
            }}
          >
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-table p-5 text-ink backdrop:bg-transparent"
      >
        <div className="flex h-8 items-center justify-end">
          <form method="dialog">
            <button className="pill">Close</button>
          </form>
        </div>
        <nav aria-label="Main" className="mt-10">
          <ul className="space-y-1">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <GlideLink
                  href={item.href}
                  onClick={() => menu.current?.close()}
                  aria-current={isCurrent(item.href, pathname) ? 'page' : undefined}
                  className="block py-1.5 text-display aria-[current=page]:underline aria-[current=page]:decoration-4"
                >
                  {item.label}
                </GlideLink>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  )
}
