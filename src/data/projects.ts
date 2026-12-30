/**
 * Every project on the site.
 *
 * Statuses and claims come from each repository's own README, checked on the
 * date in `CHECKED_ON`. See docs/evidence-register.md before changing one.
 */
export const PROJECTS_CHECKED_ON = '2026-12-30'

export type ProjectType = 'Developer tool' | 'Application' | 'Community tool'
export type ProjectStage = 'Available' | 'Pre-release' | 'In development' | 'Prototype'
export type Tint = 'blue' | 'yellow' | 'red' | 'green'
export type ArtId = 'fence' | 'threads' | 'commute' | 'globe' | 'document' | 'planner' | 'voice' | 'rain' | 'film' | 'ticket'

export interface Shot {
  src: string
  width: number
  height: number
  alt: string
}

export type Cover = { kind: 'shot'; shot: Shot; tint: Tint } | { kind: 'art'; art: ArtId; tint: Tint }

export interface Project {
  slug: string
  name: string
  line: string
  type: ProjectType
  stage: ProjectStage
  /** The exact status, in the words the repository supports. */
  status: string
  languages: string[]
  stack: string[]
  repo: string
  links?: { label: string; href: string }[]
  cover: Cover
  shots?: Shot[]
  /** Projects with a story have their own page. */
  story?: {
    problem: string
    approach: string
    decisions: { title: string; text: string }[]
    now: string
  }
}

const phone = (name: string, height: number, alt: string): Shot => ({
  src: `/images/work/${name}.webp`,
  width: 640,
  height,
  alt,
})
const wide = (name: string, height: number, alt: string, width = 1400): Shot => ({
  src: `/images/work/${name}.webp`,
  width,
  height,
  alt,
})
const repo = (name: string) => `https://github.com/iclectic/${name}`

export const projects: Project[] = [
  {
    slug: 'state-fence',
    name: 'StateFence',
    line: 'Catches invalid state changes and late responses before they reach the person using the application.',
    type: 'Developer tool',
    stage: 'Available',
    status: 'Published on pub.dev, version 0.1.0',
    languages: ['Dart'],
    stack: ['Dart', 'Flutter'],
    repo: repo('state-fence'),
    links: [{ label: 'pub.dev package', href: 'https://pub.dev/packages/state_fence' }],
    cover: { kind: 'art', art: 'fence', tint: 'red' },
    shots: [
      phone('statefence-stale', 1333, 'The StateFence example application explaining a stale search, with a button that runs the race'),
      phone('statefence-checkout', 1333, 'The StateFence example application showing a guarded checkout in its idle state'),
    ],
    story: {
      problem:
        'The problems that hold my attention are the ones that pass a demonstration and fail on a train. A slow response arrives after a newer one. A button is pressed twice. A screen insists that a payment succeeded when it did not.',
      approach:
        'You declare the transitions that are allowed, and anything else is rejected and reported. You then choose what happens when requests overlap. With latestWins, an older answer that arrives late is discarded, so it cannot replace a newer one.',
      decisions: [
        {
          title: 'It is not a state-management framework',
          text: 'StateFence works beside Provider, Riverpod or Bloc and does not ask a team to replace any of them. It never owns the state object, which keeps the public interface small and lets a team adopt it one screen at a time.',
        },
        {
          title: 'The core is pure Dart',
          text: 'The core package does not depend on Flutter. Adapters depend on the core, and the core depends on none of them.',
        },
        {
          title: 'Every call has an identity',
          text: 'Each run of a guarded operation produces a token. Only the newest token may change what you see, so race conditions can be tested without real delays.',
        },
      ],
      now: 'The core package is published under the MIT licence. Companion packages for Flutter, Provider, Riverpod, Bloc and testing are in the repository and have not been published yet.',
    },
  },
  {
    slug: 'flutter-state-visualiser',
    name: 'Flutter State Visualiser',
    line: 'Replays a Flutter update one step at a time, so you can see which widgets rebuild and which elements survive.',
    type: 'Developer tool',
    stage: 'Available',
    status: 'Agent skill and teaching gallery',
    languages: ['JavaScript', 'Dart'],
    stack: ['Node.js', 'JavaScript', 'Flutter'],
    repo: repo('flutter-state-visualiser-skill'),
    cover: {
      kind: 'shot',
      tint: 'blue',
      shot: wide('visualiser-setstate', 1021, 'Flutter State Visualiser showing the anatomy of setState, with an execution map, source code and a timeline'),
    },
    shots: [wide('visualiser-provider', 1021, 'The provider rebuild view in dark mode, with the affected branch highlighted')],
    story: {
      problem:
        'Say you reorder a list in Flutter and the state seems to end up on the wrong row. The screen shows the result, but not which element and State object each row kept.',
      approach:
        'The gallery follows each update from the Dart callback to the objects behind the screen. A timeline steps forwards and backwards, and the diagram and highlighted source lines follow the same event.',
      decisions: [
        {
          title: 'One file, no network',
          text: 'The generator produces a standalone HTML file that opens in a browser, even offline, so a workshop does not depend on the venue connection.',
        },
        {
          title: 'Predict first',
          text: 'Comparisons and prediction questions give people a result to check against their own reasoning.',
        },
      ],
      now: 'Five flagship views cover setState, the three trees, keys, ChangeNotifier and Provider. The skill can also read your own Dart source.',
    },
  },
  {
    slug: 'flutter-what-if',
    name: 'Flutter What-If Engine',
    line: 'Tests a refactor before you commit to it. Sometimes the answer is that the original code was better.',
    type: 'Developer tool',
    stage: 'Prototype',
    status: 'Experimental, version 0.2.0',
    languages: ['JavaScript', 'Dart'],
    stack: ['Node.js', 'JavaScript', 'Flutter'],
    repo: repo('flutter-what-if-skill'),
    cover: {
      kind: 'shot',
      tint: 'yellow',
      shot: wide('whatif-ownership', 875, 'A What-If Engine report asking what would happen if pagesRead moved into the panel that displays it'),
    },
    shots: [wide('whatif-break-even', 1112, 'A chart of measured ratios showing where a Map index starts to beat a linear scan', 834)],
    story: {
      problem:
        'Suppose you are about to move some state, add keys to a list, or replace a linear search with a Map. You probably have a reason to expect it to help. That expectation is rarely checked.',
      approach:
        'The engine builds the alternatives in a copy of your project, runs the same interactions against each one, checks that the behaviour you care about has not changed, and measures what was supposed to improve.',
      decisions: [
        {
          title: 'One variable at a time',
          text: 'Each variant differs from the original in one way. When that is impossible, the variant says so and its effect is not credited to a single change.',
        },
        {
          title: 'It is allowed to say no',
          text: 'In the recorded break-even example, the Map index was about 12 times slower than the list scan at the operating point, so the report recommends the original code.',
        },
      ],
      now: 'Nine worked examples ship with evidence recorded from real Flutter test runs.',
    },
  },
  {
    slug: 'dart-data-structures',
    name: 'Dart Data Structures',
    line: 'Helps developers choose, visualise, test and benchmark Dart collections, and labels how each claim is known.',
    type: 'Developer tool',
    stage: 'Prototype',
    status: 'Early stage, version 0.1.1',
    languages: ['JavaScript', 'Dart'],
    stack: ['Node.js', 'JavaScript', 'Dart'],
    repo: repo('dart-data-structures-skill'),
    cover: {
      kind: 'shot',
      tint: 'green',
      shot: wide('dart-gallery', 1069, 'The Dart collection decision view with a diagram, a timeline and highlighted source'),
    },
    shots: [wide('dart-hashing', 856, 'The hashing view, with entries placed into buckets')],
  },
  {
    slug: 'beautiful-readme',
    name: 'Beautiful README',
    line: 'Produces repository documentation from evidence in the code, and refuses to invent the rest.',
    type: 'Developer tool',
    stage: 'Available',
    status: 'Agent skill, version 1.1.0',
    languages: ['Python'],
    stack: ['Python'],
    repo: repo('beautiful-readme-skill'),
    cover: { kind: 'art', art: 'document', tint: 'yellow' },
  },
  {
    slug: 'flashhh',
    name: 'Flashhh',
    line: 'Flashcards with spaced repetition, stored locally first. Nothing joins a deck until the learner approves it.',
    type: 'Application',
    stage: 'Pre-release',
    status: 'Pre-release, version 0.1.0',
    languages: ['Dart'],
    stack: ['Flutter', 'SQLite', 'Node.js'],
    repo: repo('flashhh-cards'),
    cover: {
      kind: 'shot',
      tint: 'green',
      shot: phone('flashhh-answer', 1385, 'A Flashhh card showing the answer about the CAP theorem, with four grading buttons'),
    },
    shots: [
      phone('flashhh-home', 1385, 'The Flashhh home screen with eleven cards due and a row of decks'),
      phone('flashhh-question', 1385, 'A Flashhh card showing only the question'),
    ],
    story: {
      problem:
        'Most people revise by re-reading. It feels productive, but it is not. What helps is pulling an answer out of your own memory, and doing so again just before you would have forgotten it.',
      approach:
        'You capture your material, turn it into cards you have checked yourself, and let spaced repetition decide when you see each one again. A timed quiz then shows what has actually stuck.',
      decisions: [
        {
          title: 'The learner has the final say',
          text: 'Artificial intelligence can draft a card, but nothing joins a deck until the learner approves it.',
        },
        {
          title: 'The button tells the truth',
          text: 'Each grading button shows the real interval that will follow, and insights are built only from your own history.',
        },
      ],
      now: 'Flashhh is pre-release software and is not on the App Store or Google Play.',
    },
  },
  {
    slug: 'textara',
    name: 'Textara',
    line: 'A private reader for EPUB and PDF books. Idea Threads connect a highlight in one book to a highlight in another.',
    type: 'Application',
    stage: 'Pre-release',
    status: 'Pre-release',
    languages: ['Dart'],
    stack: ['Flutter', 'SQLite'],
    repo: repo('TEXTARA'),
    cover: { kind: 'art', art: 'threads', tint: 'green' },
    story: {
      problem:
        'The point of the application is not only to turn pages. The passages worth keeping are usually scattered across several books, and most readers keep them apart.',
      approach:
        'You import a DRM-free book you already own, read it with the typography that suits you, keep the passages that matter, and gather them into Idea Threads you can export.',
      decisions: [
        {
          title: 'Everything stays on the device',
          text: 'There is no account, no advertising, no subscription, and no copy of your library on a server.',
        },
        {
          title: 'Chapters are drawn as text',
          text: 'EPUB chapters are drawn with Flutter text and not a web view, so type size, line height, margins and font are under the control of the reader.',
        },
      ],
      now: 'Textara is in pre-release. Store listings and a signed release build are still to come.',
    },
  },
  {
    slug: 'readtrail',
    name: 'ReadTrail',
    line: 'An offline reading tracker. Log pages and timed sessions, and keep the notes that stay with you.',
    type: 'Application',
    stage: 'Pre-release',
    status: 'Release candidate',
    languages: ['TypeScript'],
    stack: ['React Native', 'Expo', 'SQLite'],
    repo: repo('readtrail'),
    cover: {
      kind: 'shot',
      tint: 'yellow',
      shot: phone('readtrail-library', 1422, 'The ReadTrail library with Middlemarch, A Gentleman in Moscow and Project Hail Mary'),
    },
    shots: [
      phone('readtrail-details', 1422, 'Book details for Middlemarch, with progress history and notes'),
      phone('readtrail-stats', 1422, 'Reading insights calculated from local reading history'),
    ],
    story: {
      problem:
        'A reading tracker should not need an account, a feed or a social layer. If you never search a catalogue, it should never need the network.',
      approach:
        'You keep a personal library, log pages and timed sessions, and write notes when something stays with you. Goals and statistics stay on your phone, in SQLite.',
      decisions: [
        {
          title: 'A tracker, not a reader',
          text: 'It does not open ebook files. That keeps the product honest and small.',
        },
        {
          title: 'Rules kept apart from screens',
          text: 'Progress, streaks and goals are pure functions, separate from storage and from the interface.',
        },
      ],
      now: 'A 1.0 release candidate is in the repository. It has not been released in a store.',
    },
  },
  {
    slug: 'cuevora',
    name: 'Cuevora',
    line: 'A teleprompter with voice and gesture control, usable immediately without an account.',
    type: 'Application',
    stage: 'In development',
    status: 'In development',
    languages: ['TypeScript', 'Swift'],
    stack: ['React', 'Capacitor', 'SwiftUI'],
    repo: repo('Cuevora'),
    links: [
      { label: 'Native iOS version', href: repo('Cuevora_iOS') },
      {
        label: 'Article: Building Cuevora',
        href: 'https://dev.to/intelgreatnez/building-cuevora-what-a-teleprompter-taught-me-about-building-software-people-can-trust-2hap',
      },
    ],
    cover: {
      kind: 'shot',
      tint: 'red',
      shot: phone('cuevora-splash', 1418, 'The Cuevora opening screen'),
    },
    shots: [phone('cuevora-player', 1418, 'The Cuevora player showing a script in large white type on black')],
    story: {
      problem:
        'People who record themselves need a script that scrolls reliably while the camera runs, without a subscription in the way.',
      approach:
        'One TypeScript codebase serves iOS, Android and the web. Scripts, revisions and settings are stored locally by default, and voice, touch and keyboard all control the scroll.',
      decisions: [
        {
          title: 'Guest mode comes first',
          text: 'Signing in is optional, so the application works fully with no backend.',
        },
        {
          title: 'A separate native version',
          text: 'The iOS version is written in SwiftUI. Scripts, rehearsal reports and recordings stay on the device.',
        },
      ],
      now: 'Both versions are in development and neither is claimed as a store release.',
    },
  },
  {
    slug: 'kinfold',
    name: 'Kinfold',
    line: 'Practise attention, speed and memory with family photographs, stories and short daily sessions.',
    type: 'Application',
    stage: 'Prototype',
    status: 'Early prototype',
    languages: ['Dart'],
    stack: ['Flutter'],
    repo: repo('naico'),
    cover: {
      kind: 'shot',
      tint: 'blue',
      shot: phone('kinfold-answer', 1421, 'A Kinfold question about the year of a family photograph, answered, with the story behind it'),
    },
    shots: [phone('kinfold-today', 1421, 'The Kinfold screen for today, with a short session and a story to tell')],
  },
  {
    slug: 'coleggo',
    name: 'Coleggo',
    line: 'Lift sharing for verified colleagues, organised around regular commutes with backup cover.',
    type: 'Application',
    stage: 'Prototype',
    status: 'Prototype',
    languages: ['Dart', 'TypeScript'],
    stack: ['Flutter', 'Node.js', 'PostgreSQL'],
    repo: repo('Coleggo'),
    cover: { kind: 'art', art: 'commute', tint: 'blue' },
    story: {
      problem:
        'Someone at your company already drives a similar route to work, and you want a reliable, greener way to share that commute.',
      approach:
        'Colleagues form small circles around a regular journey. The matching explains its reasoning, understands shifts that run past midnight, and keeps a backup ready when a driver cancels.',
      decisions: [
        {
          title: 'Not a taxi service',
          text: 'It has no public marketplace, no fares and no live tracking. Trust stays inside the organisation.',
        },
      ],
      now: 'Coleggo is a prototype with a Flutter client and a server in the same repository.',
    },
  },
  {
    slug: 'verimundi',
    name: 'VeriMundi',
    line: 'News discovery that gives space to underreported and positive stories. Sources stay visible, and so does uncertainty.',
    type: 'Application',
    stage: 'In development',
    status: 'In development',
    languages: ['C#', 'Dart'],
    stack: ['Flutter', 'ASP.NET Core', 'PostgreSQL'],
    repo: repo('verimundi'),
    cover: { kind: 'art', art: 'globe', tint: 'red' },
    story: {
      problem:
        'I built VeriMundi because the international feeds I usually see feel narrow. They reward volume and familiarity: the same countries, the same story shapes.',
      approach:
        'You scan a map or a feed, open a story, compare sources, and read the confirmed facts beside the uncertainties. Severity is kept separate from tone.',
      decisions: [
        {
          title: 'One server, clear modules',
          text: 'I chose a modular monolith over microservices because the scoring and clustering need strong typing and tests more than they need process boundaries.',
        },
        {
          title: 'Permission before publication',
          text: 'A source must be approved in a registry before it can be used. I would rather leave a source dark than invent a clearance.',
        },
      ],
      now: 'It runs end to end locally with a fictional catalogue. It is not a finished live news product.',
    },
  },
  {
    slug: 'dayweft',
    name: 'Dayweft',
    line: 'A day planner that suggests a new plan when the first one slips, and explains why.',
    type: 'Application',
    stage: 'In development',
    status: 'In development',
    languages: ['Dart'],
    stack: ['Flutter', 'SQLite'],
    repo: repo('dayweft'),
    cover: { kind: 'art', art: 'planner', tint: 'yellow' },
  },
  {
    slug: 'voxcita',
    name: 'VoxCita',
    line: 'Voice notes that stay on the device, designed so that each insight points to its source.',
    type: 'Application',
    stage: 'In development',
    status: 'Early development',
    languages: ['Dart'],
    stack: ['Flutter'],
    repo: repo('VOXCITA'),
    cover: { kind: 'art', art: 'voice', tint: 'blue' },
  },
  {
    slug: 'dry-slots',
    name: 'Dry Slots',
    line: 'A weather application that answers one British question: when will it be dry?',
    type: 'Application',
    stage: 'Prototype',
    status: 'Prototype',
    languages: ['Dart'],
    stack: ['Flutter'],
    repo: repo('DrySlot'),
    cover: { kind: 'art', art: 'rain', tint: 'green' },
  },
  {
    slug: 'causaframe',
    name: 'CausaFrame',
    line: 'Turns notes, tables and code into animated explanations.',
    type: 'Developer tool',
    stage: 'Prototype',
    status: 'Experiment',
    languages: ['TypeScript'],
    stack: ['TypeScript', 'Three.js'],
    repo: repo('causaframe'),
    cover: { kind: 'art', art: 'film', tint: 'red' },
  },
  {
    slug: 'checkin-qr',
    name: 'Meetup Check In QR',
    line: 'Checks people in to a meetup with QR codes, works offline, and exports clean attendance data.',
    type: 'Community tool',
    stage: 'Prototype',
    status: 'Repository, last changed in February 2026',
    languages: ['Dart'],
    stack: ['Flutter', 'Supabase'],
    repo: repo('checkin-qr'),
    cover: { kind: 'art', art: 'ticket', tint: 'yellow' },
  },
]

export const storyProjects = projects.filter((project) => project.story)

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
