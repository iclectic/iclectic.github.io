'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from 'react'

/**
 * Moves between pages with the browser's own view transitions.
 * A picture marked with `data-glide` inside the link travels to the element
 * named "glide" on the next page. Browsers without support simply navigate.
 */
type Go = (href: string, picture?: HTMLElement | null) => void

const GlideContext = createContext<Go>(() => {})

const withoutSlash = (path: string) => path.replace(/\/$/, '') || '/'

export function GlideProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const arrived = useRef<(() => void) | null>(null)

  useEffect(() => {
    arrived.current?.()
    arrived.current = null
  }, [pathname])

  const go = useCallback<Go>(
    (href, picture) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const samePage = withoutSlash(href.split('#')[0]) === withoutSlash(window.location.pathname)
      if (!document.startViewTransition || reduced || samePage) {
        router.push(href)
        return
      }

      if (picture) {
        // Only one element may carry the name, so the cover on this page gives it up.
        document.querySelectorAll<HTMLElement>('[data-glide-cover]').forEach((cover) => {
          cover.style.viewTransitionName = 'none'
        })
        picture.style.viewTransitionName = 'glide'
      }
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            // Never leave the page frozen if the next one is slow to arrive.
            const limit = window.setTimeout(resolve, 1500)
            arrived.current = () => {
              window.clearTimeout(limit)
              resolve()
            }
            router.push(href)
          })
      )
      transition.finished.finally(() => {
        if (picture) picture.style.viewTransitionName = ''
      })
    },
    [router]
  )

  return <GlideContext.Provider value={go}>{children}</GlideContext.Provider>
}

export const useGlide = () => useContext(GlideContext)

interface GlideLinkProps extends Omit<ComponentProps<typeof Link>, 'href'> {
  href: string
  /** Finds the travelling picture when it is not inside the link. */
  picture?: () => HTMLElement | null | undefined
}

export function GlideLink({ href, onClick, picture, ...props }: GlideLinkProps) {
  const go = useGlide()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    go(href, picture?.() ?? event.currentTarget.querySelector<HTMLElement>('[data-glide]'))
  }

  return <Link href={href} onClick={handleClick} {...props} />
}

/** An internal link that glides, or a plain link to another site. */
export function SmartLink({
  href,
  children,
  className,
  picture,
}: {
  href: string
  children: ReactNode
  className?: string
  picture?: GlideLinkProps['picture']
}) {
  if (href.startsWith('/')) {
    return (
      <GlideLink href={href} className={className} picture={picture}>
        {children}
      </GlideLink>
    )
  }
  return (
    <a href={href} className={className} rel="noopener noreferrer">
      {children}
    </a>
  )
}
