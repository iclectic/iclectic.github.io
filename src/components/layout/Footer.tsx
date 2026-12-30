import { GlideLink } from '@/components/ui/Glide'
import { footerNavigation, site } from '@/data/site'

const elsewhere = [
  { label: 'GitHub', href: site.links.github },
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'DEV', href: site.links.dev },
  { label: 'pub.dev', href: site.links.pubdev },
  { label: 'RSS', href: '/rss.xml' },
]

export default function Footer() {
  return (
    <footer className="mt-28 bg-table">
      <div className="page grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="max-w-[18ch] text-title">Would you like to speak, host or build something?</p>
          <GlideLink href="/contact" className="button mt-6">
            Get in touch
          </GlideLink>
        </div>
        <nav aria-label="All pages">
          <ul className="space-y-1">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <GlideLink href={item.href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {item.label}
                </GlideLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Elsewhere">
          <ul className="space-y-1">
            {elsewhere.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="page pb-10 text-small text-soft">
        © {new Date().getFullYear()} {site.name}, {site.location}
      </p>
    </footer>
  )
}
