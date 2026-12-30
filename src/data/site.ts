export const site = {
  name: 'Ibim Braide',
  alternateName: 'Tubo-Ibim Braide',
  url: 'https://ibimbraide.com',
  locale: 'en-GB',
  title: 'Ibim Braide, software engineer and community organiser',
  description:
    'Ibim Braide is a software engineer in Birmingham, United Kingdom, who builds applications and developer tools, and organises Flutter Birmingham, Golang Birmingham and Brum.js.',
  role: 'Software engineer and developer community organiser',
  location: 'Birmingham, United Kingdom',
  email: 'ibimbraide@gmail.com',
  links: {
    github: 'https://github.com/iclectic',
    linkedin: 'https://www.linkedin.com/in/ibim-braide/',
    dev: 'https://dev.to/intelgreatnez',
    pubdev: 'https://pub.dev/packages/state_fence',
  },
} as const

export interface NavItem {
  label: string
  href: string
}

export const mainNavigation: NavItem[] = [
  { label: 'Work', href: '/projects' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Community', href: '/community' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerNavigation: NavItem[] = [
  ...mainNavigation,
  { label: 'Open source', href: '/open-source' },
  { label: 'CV', href: '/cv' },
]
