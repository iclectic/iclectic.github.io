/**
 * Talks, contributions, communities, research and education.
 * Each entry has a public source. docs/evidence-register.md records the checks.
 */
export interface Source {
  label: string
  href: string
}

export interface Talk {
  id: string
  title: string
  event: string
  place: string
  date: string
  summary: string
  with?: string
  sources: Source[]
}

export const talks: Talk[] = [
  {
    id: 'dev-talk',
    title: 'State Boundaries in Flutter: A Live Refactor from setState to Maintainable Architecture',
    event: '{dev.talk}',
    place: 'Bournemouth University',
    date: '2026-12-16',
    with: 'Oluwabukunmi Rufus',
    summary:
      'A live refactor that shows how choosing the right boundaries for state makes a Flutter application easier to understand and maintain.',
    sources: [
      { label: 'Event page', href: 'https://devdottalk.uk/2026-december-location-info.html' },
      {
        label: 'Write-up by the organisers',
        href: 'https://www.linkedin.com/posts/dev-talk_just-before-all-the-festivities-kicked-off-activity-7543309769558765568-ZaYi',
      },
    ],
  },
  {
    id: 'leeds-mobile',
    title: 'State Without the Headache: Three Boundaries Every Flutter App Needs',
    event: 'Leeds Mobile',
    place: 'Hippo Digital, Leeds',
    date: '2026-10-22',
    summary:
      'The talk asks three questions of any piece of state. Who owns it? Who can reach it? Who needs to know when it changes?',
    sources: [
      { label: 'Event page', href: 'https://www.meetup.com/leeds-mobile/events/316430589/' },
      { label: 'Demonstration code', href: 'https://github.com/iclectic/state-without-the-headache-demo' },
    ],
  },
  {
    id: 'flutter-birmingham-state',
    title: 'Avoiding Headaches with State in Flutter',
    event: 'Flutter Birmingham',
    place: 'The Jointworks, Birmingham',
    date: '2026-02-27',
    with: 'Oluwabukunmi Rufus',
    summary: 'A beginner-friendly introduction to understanding and managing state, built around a small shop.',
    sources: [
      { label: 'Event page', href: 'https://www.meetup.com/flutter-birmingham/events/313271962/' },
      { label: 'Slides and demonstration', href: 'https://github.com/iclectic/State-Layers-Demo' },
    ],
  },
]

export interface Contribution {
  project: string
  number: number
  href: string
  merged: string
  summary: string
  kind: 'Code' | 'Tooling' | 'Documentation'
}

const pr = (repo: string, number: number) => `https://github.com/${repo}/pull/${number}`

export const contributions: Contribution[] = [
  { project: 'JMo Security', number: 590, href: pr('jimmy058910/jmo-security-repo', 590), merged: '2026-06-23', kind: 'Documentation', summary: 'A worked example that takes a new user through one complete scan of a Python package.' },
  { project: 'JMo Security', number: 572, href: pr('jimmy058910/jmo-security-repo', 572), merged: '2026-06-16', kind: 'Tooling', summary: 'Dockerfiles are checked with Hadolint in continuous integration.' },
  { project: 'Fairlearn', number: 1618, href: pr('fairlearn/fairlearn', 1618), merged: '2026-01-27', kind: 'Tooling', summary: 'A newer minimum version of Matplotlib, which allowed an old warning filter to be removed.' },
  { project: 'Astro', number: 14777, href: pr('withastro/astro', 14777), merged: '2025-11-24', kind: 'Code', summary: 'The Cloudflare adapter uses shared internal helpers in place of its own duplicated copies.' },
  { project: 'Prefect', number: 19414, href: pr('PrefectHQ/prefect', 19414), merged: '2025-11-18', kind: 'Code', summary: 'Deployment triggers are validated after their templates are resolved, so templated Boolean values are no longer rejected too early.' },
  { project: 'Vitest', number: 9016, href: pr('vitest-dev/vitest', 9016), merged: '2025-11-17', kind: 'Code', summary: 'Stack traces in browser mode can use the external source maps that dependencies provide.' },
  { project: 'Rudof', number: 386, href: pr('rudof-project/rudof', 386), merged: '2025-11-06', kind: 'Code', summary: 'Python signatures show the default values of enumerations.' },
  { project: 'CodeBoarding', number: 99, href: pr('CodeBoarding/CodeBoarding', 99), merged: '2025-11-04', kind: 'Tooling', summary: 'Automatic formatting with Black, applied through pre-commit and continuous integration.' },
  { project: 'Learn OpenUSD', number: 25, href: pr('NVIDIA-Omniverse/LearnOpenUSD', 25), merged: '2025-10-26', kind: 'Documentation', summary: 'A small correction to the Default Prim lesson.' },
  { project: 'Mapperly', number: 1941, href: pr('riok/mapperly', 1941), merged: '2025-10-07', kind: 'Code', summary: 'MapperIgnore can exclude conversion methods from generated C# mappings.' },
  { project: 'Django CRM', number: 273, href: pr('DjangoCRM/django-crm', 273), merged: '2025-08-26', kind: 'Code', summary: 'Requests that do not involve payments can be marked as cases.' },
  { project: 'Meilisearch Python SDK', number: 1417, href: pr('sanders41/meilisearch-python-sdk', 1417), merged: '2025-08-25', kind: 'Code', summary: 'Search results expose the query vector.' },
  { project: 'pandas-stubs', number: 1335, href: pr('pandas-dev/pandas-stubs', 1335), merged: '2025-08-25', kind: 'Code', summary: 'More accurate types for DataFrame.from_records.' },
  { project: 'Operation Code', number: 1940, href: pr('OperationCode/front-end', 1940), merged: '2025-08-17', kind: 'Code', summary: 'Home page styles moved from CSS modules to Tailwind classes.' },
]

export interface Community {
  id: string
  name: string
  role: string
  size: string
  about: string
  sources: Source[]
}

/** Membership is a rounded figure from each public Meetup page. */
export const COMMUNITIES_CHECKED_ON = '2026-12-30'

export const communities: Community[] = [
  {
    id: 'flutter-birmingham',
    name: 'Flutter Birmingham',
    role: 'Main organiser',
    size: 'More than 200 members',
    about:
      'A free meetup for anyone building with Flutter and Dart. I lead a team of three organisers, shape the programme, and bring in the speakers, sponsors and hosts behind each event.',
    sources: [
      { label: 'Meetup', href: 'https://www.meetup.com/flutter-birmingham/' },
      { label: 'Website', href: 'https://www.flutterbirmingham.co.uk/' },
    ],
  },
  {
    id: 'golang-birmingham',
    name: 'Golang Birmingham',
    role: 'Main organiser',
    size: 'More than 500 members',
    about:
      'An evening for people interested in Go and the wider craft of software engineering. I organise its events from the first conversation with a speaker to the evening itself, and manage its sponsorship and partnerships.',
    sources: [
      { label: 'Meetup', href: 'https://www.meetup.com/golang-birmingham/' },
      { label: 'Website', href: 'https://golangbirmingham.org/' },
    ],
  },
  {
    id: 'brum-js',
    name: 'Brum.js',
    role: 'Main organiser',
    size: 'About 1,600 members',
    about:
      'An established JavaScript community. I am responsible for its strategy, venues and sponsors. Its next events are planned for 2027.',
    sources: [{ label: 'Meetup', href: 'https://www.meetup.com/brum_js/' }],
  },
]

export interface CommunityEvent {
  date: string
  title: string
  community: 'Flutter Birmingham' | 'Golang Birmingham'
  speakers: string
  href: string
}

const fb = (id: number) => `https://www.meetup.com/flutter-birmingham/events/${id}/`
const gb = (id: number) => `https://www.meetup.com/birminghamgodevs/events/${id}/`

/** Events from 2026 with a public Meetup page. */
export const events: CommunityEvent[] = [
  { date: '2026-12-03', title: 'Two Requests, One Credit Left', community: 'Golang Birmingham', speakers: 'Godsend Joseph', href: gb(317070051) },
  { date: '2026-10-08', title: 'Performance, systems programming and networking with Go', community: 'Golang Birmingham', speakers: 'Samuel Adetunji and Kumbirai Tanekha', href: gb(316311971) },
  { date: '2026-09-15', title: 'One Login, Many Apps', community: 'Flutter Birmingham', speakers: 'George Ikwegbu', href: fb(316346167) },
  { date: '2026-07-07', title: 'Flutter Futures with GenUI and Edge AI', community: 'Flutter Birmingham', speakers: 'Manu Kenchappa Junjanna and Damilare Bakare', href: fb(314819862) },
  { date: '2026-07-02', title: 'Distributed compute, Fx and SSH routing', community: 'Golang Birmingham', speakers: 'Richard Hill, Ryan Lee and Justin Chadwell', href: gb(315166517) },
  { date: '2026-03-25', title: 'JSON schemas and durable execution', community: 'Golang Birmingham', speakers: 'Ryan Lee and Simon Emms', href: gb(313513817) },
  { date: '2026-03-23', title: 'Golden Tests: Your CI’s Pixel Patrol', community: 'Flutter Birmingham', speakers: 'Online session', href: fb(313712345) },
  { date: '2026-02-27', title: 'Building Better Flutter Applications', community: 'Flutter Birmingham', speakers: 'Ibim Braide and Oluwabukunmi Rufus', href: fb(313271962) },
  { date: '2026-01-24', title: 'Mobile Frameworks Comparison', community: 'Flutter Birmingham', speakers: 'Franklin Oladipo and Daniel Jermaine', href: fb(312994946) },
]

export const paper = {
  title: 'Applying Normative Ethical Theories to AI Decision-Making: Balancing Harms, Benefits, and Designer Responsibilities',
  date: '2026-02-26',
  summary:
    'The paper draws on utilitarianism, deontology and virtue ethics to ask how the people who design automated decisions should weigh harm, benefit and their own responsibility.',
  note: 'It is shared on SSRN, which is a repository for research and not a peer-reviewed journal.',
  href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6153030',
}

/** Articles published on DEV under Ibim's own account. */
export const devArticles = [
  { title: 'Building Cuevora: what a teleprompter taught me about building software people can trust', date: '2026-04-18', href: 'https://dev.to/intelgreatnez/building-cuevora-what-a-teleprompter-taught-me-about-building-software-people-can-trust-2hap' },
  { title: 'The AI Bubble Is Not About AI', date: '2025-12-31', href: 'https://dev.to/intelgreatnez/the-ai-bubble-is-not-about-ai-1bmp' },
  { title: 'Why push and pop Feel Natural and shift Does Not', date: '2025-12-29', href: 'https://dev.to/intelgreatnez/why-push-and-pop-feel-natural-and-shift-does-not-8d3' },
  { title: 'JavaScript Closures: The Quiet Mechanism Running Your Code', date: '2025-12-28', href: 'https://dev.to/intelgreatnez/javascript-closures-the-quiet-mechanism-running-your-code-556i' },
]

export const education = [
  { award: 'Master of Science in Computer Science', place: 'Birmingham City University' },
  { award: 'Bachelor of Engineering in Computer Engineering', place: 'University of Benin' },
]

/** Earlier roles whose dates agree across the sources Ibim has published. */
export const earlierRoles = [
  { role: 'Microsoft 365 technical support engineer', place: 'Tek Experts', period: '2021 to 2022' },
  { role: 'Mechanical maintenance technician, trainee', place: 'Prime Atlantic Cegelec', period: '2019 to 2021' },
  { role: 'Information technology support specialist', place: 'Frannberry School', period: '2017 to 2019' },
]

/** Copied from the "Now" section Ibim maintains at github.com/iclectic. */
export const now = {
  reviewed: 'December 2026',
  items: [
    { verb: 'Building', text: 'the StateFence companion packages, and tools that make Flutter behaviour visible.' },
    { verb: 'Organising', text: 'Flutter Birmingham, Golang Birmingham and Brum.js, with the 2027 programme in preparation.' },
    { verb: 'Studying', text: 'Go, Rust, systems programming and software performance.' },
    { verb: 'Testing', text: 'how far artificial intelligence agents can maintain a repository when the boundaries are strict.' },
    { verb: 'Preparing', text: 'further talks and articles on state and application correctness.' },
  ],
}

export const capabilities = [
  { area: 'Languages', items: 'C#, TypeScript, JavaScript, Dart and Python' },
  { area: 'Applications', items: 'Flutter, React, React Native, Expo, Electron and ASP.NET' },
  { area: 'Data and infrastructure', items: 'PostgreSQL, SQLite, Microsoft Azure, Application Insights and GitHub Actions' },
  { area: 'Practices', items: 'Clean Architecture, state management, automated testing, observability, continuous integration and local-first design' },
  { area: 'Actively learning', items: 'Go, Rust, systems programming and distributed systems' },
]
