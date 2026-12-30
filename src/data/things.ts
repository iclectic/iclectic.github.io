import type { ArtId, Tint } from './projects'

/** Objects on the home page table. Positions are percentages of the table. */
export type ThingGroup = 'apps' | 'tools' | 'stage' | 'people'

export type ThingLook =
  | { kind: 'image'; src: string; fit: 'phone' | 'screen' | 'portrait' }
  | { kind: 'art'; art: ArtId; tint: Tint }
  | { kind: 'ticket'; event: string; day: string; place: string; tint: Tint }
  | { kind: 'badge'; top: string; bottom: string; tint: Tint }
  | { kind: 'paper'; title: string }
  | { kind: 'merge'; repo: string; number: string }

export interface Thing {
  id: string
  name: string
  group: ThingGroup
  /** Sort key, or null for something that is ongoing. */
  date: string | null
  dateLabel: string
  meta: string
  text: string
  links: { label: string; href: string }[]
  w: number
  h: number
  /** Desktop place and tilt. */
  at: [x: number, y: number, tilt: number]
  /** Phone place and scale. */
  small: [x: number, y: number, scale: number]
  look: ThingLook
}

export const groups: { id: ThingGroup; label: string }[] = [
  { id: 'apps', label: 'Applications' },
  { id: 'tools', label: 'Tools and code' },
  { id: 'stage', label: 'Talks and research' },
  { id: 'people', label: 'People' },
]

export const things: Thing[] = [
  {
    id: 'ibim', name: 'Ibim Braide', group: 'people', date: null, dateLabel: 'Today',
    meta: 'Birmingham, United Kingdom',
    text: 'I am Ibim, also known as Tubo-Ibim Braide. I am always happy to talk about application correctness, developer tools, or a community event that needs a speaker.',
    links: [{ label: 'More about me', href: '/about' }, { label: 'Say hello', href: '/contact' }],
    w: 150, h: 168, at: [30, 15, -5], small: [50, 12, 0.72],
    look: { kind: 'image', src: '/images/profile/ibim-braide.webp', fit: 'portrait' },
  },
  {
    id: 'flashhh', name: 'Flashhh', group: 'apps', date: '2026-09-28', dateLabel: 'Since Sep 2026',
    meta: 'Application, pre-release',
    text: 'Flashcards with spaced repetition, stored locally first. Artificial intelligence can draft a card, but nothing joins a deck until the learner approves it.',
    links: [{ label: 'Open the project', href: '/projects/flashhh' }],
    w: 132, h: 286, at: [8, 31, -7], small: [15, 21, 0.66],
    look: { kind: 'image', src: '/images/work/flashhh-answer.webp', fit: 'phone' },
  },
  {
    id: 'visualiser', name: 'Flutter State Visualiser', group: 'tools', date: '2026-12-04', dateLabel: 'Dec 2026',
    meta: 'Developer tool',
    text: 'Replays a Flutter update one step at a time, so you can see which widgets rebuild, which elements survive and why a reordered list can lose its state.',
    links: [{ label: 'Open the project', href: '/projects/flutter-state-visualiser' }],
    w: 272, h: 198, at: [86, 17, 4], small: [77, 56, 0.6],
    look: { kind: 'image', src: '/images/work/visualiser-setstate.webp', fit: 'screen' },
  },
  {
    id: 'statefence', name: 'StateFence', group: 'tools', date: '2026-11-02', dateLabel: 'Nov 2026',
    meta: 'Published on pub.dev, version 0.1.0',
    text: 'My correctness toolkit for Dart and Flutter. It catches invalid state changes and late responses before they reach the person using the application.',
    links: [{ label: 'Open the project', href: '/projects/state-fence' }, { label: 'pub.dev', href: 'https://pub.dev/packages/state_fence' }],
    w: 176, h: 176, at: [76, 80, -6], small: [19, 53, 0.6],
    look: { kind: 'art', art: 'fence', tint: 'red' },
  },
  {
    id: 'readtrail', name: 'ReadTrail', group: 'apps', date: '2025-12-16', dateLabel: 'Since Dec 2025',
    meta: 'Application, release candidate',
    text: 'An offline reading tracker. You keep a personal library, log pages and timed sessions, and write notes when something stays with you.',
    links: [{ label: 'Open the project', href: '/projects/readtrail' }],
    w: 132, h: 293, at: [92, 60, 6], small: [86, 23, 0.66],
    look: { kind: 'image', src: '/images/work/readtrail-library.webp', fit: 'phone' },
  },
  {
    id: 'devtalk', name: '{dev.talk} Bournemouth', group: 'stage', date: '2026-12-16', dateLabel: '16 Dec 2026',
    meta: 'Talk, 16 December 2026',
    text: 'State Boundaries in Flutter: A Live Refactor from setState to Maintainable Architecture. Presented with Oluwabukunmi Rufus at Bournemouth University.',
    links: [{ label: 'All talks', href: '/speaking' }, { label: 'Event page', href: 'https://devdottalk.uk/2026-december-location-info.html' }],
    w: 248, h: 112, at: [57, 10, 3], small: [35, 35, 0.64],
    look: { kind: 'ticket', event: '{dev.talk}', day: '16 Dec 2026', place: 'Bournemouth', tint: 'yellow' },
  },
  {
    id: 'whatif', name: 'Flutter What-If Engine', group: 'tools', date: '2026-12-07', dateLabel: 'Dec 2026',
    meta: 'Developer tool, experimental',
    text: 'Tests a refactor before you commit to it. It builds the alternatives, compares their behaviour and measures what was supposed to improve. Sometimes the original code was better.',
    links: [{ label: 'Open the project', href: '/projects/flutter-what-if' }],
    w: 256, h: 160, at: [26, 84, -4], small: [31, 82, 0.56],
    look: { kind: 'image', src: '/images/work/whatif-ownership.webp', fit: 'screen' },
  },
  {
    id: 'flutter-birmingham', name: 'Flutter Birmingham', group: 'people', date: null, dateLabel: 'Ongoing',
    meta: 'Main organiser, more than 200 members',
    text: 'A free meetup for anyone building with Flutter and Dart. I shape the programme and bring in the speakers, sponsors and hosts behind each event.',
    links: [{ label: 'My communities', href: '/community' }, { label: 'Meetup', href: 'https://www.meetup.com/flutter-birmingham/' }],
    w: 128, h: 128, at: [18, 58, 8], small: [48, 46, 0.6],
    look: { kind: 'badge', top: 'Flutter', bottom: 'Birmingham', tint: 'blue' },
  },
  {
    id: 'golang-birmingham', name: 'Golang Birmingham', group: 'people', date: null, dateLabel: 'Ongoing',
    meta: 'Main organiser, more than 500 members',
    text: 'An evening for people interested in Go and the wider craft of software engineering. I organise its events, sponsorship and partnerships.',
    links: [{ label: 'My communities', href: '/community' }, { label: 'Meetup', href: 'https://www.meetup.com/golang-birmingham/' }],
    w: 128, h: 128, at: [81, 46, -9], small: [71, 42, 0.6],
    look: { kind: 'badge', top: 'Golang', bottom: 'Birmingham', tint: 'green' },
  },
  {
    id: 'brum-js', name: 'Brum.js', group: 'people', date: null, dateLabel: 'Ongoing',
    meta: 'Main organiser, about 1,600 members',
    text: 'An established JavaScript community in Birmingham. I am responsible for its strategy, venues and sponsors. Its next events are planned for 2027.',
    links: [{ label: 'My communities', href: '/community' }, { label: 'Meetup', href: 'https://www.meetup.com/brum_js/' }],
    w: 128, h: 128, at: [63, 82, 10], small: [61, 70, 0.6],
    look: { kind: 'badge', top: 'Brum.js', bottom: 'Birmingham', tint: 'yellow' },
  },
  {
    id: 'cuevora', name: 'Cuevora', group: 'apps', date: '2026-02-16', dateLabel: 'Since Feb 2026',
    meta: 'Application, in development',
    text: 'A teleprompter with voice and gesture control, built with React and Capacitor. It works immediately, without an account.',
    links: [{ label: 'Open the project', href: '/projects/cuevora' }],
    w: 118, h: 261, at: [7, 76, 5], small: [88, 78, 0.5],
    look: { kind: 'image', src: '/images/work/cuevora-splash.webp', fit: 'phone' },
  },
  {
    id: 'leeds', name: 'Leeds Mobile', group: 'stage', date: '2026-10-22', dateLabel: '22 Oct 2026',
    meta: 'Talk, 22 October 2026',
    text: 'State Without the Headache: Three Boundaries Every Flutter App Needs. Who owns it? Who can reach it? Who needs to know when it changes?',
    links: [{ label: 'All talks', href: '/speaking' }, { label: 'Event page', href: 'https://www.meetup.com/leeds-mobile/events/316430589/' }],
    w: 248, h: 112, at: [46, 83, -3], small: [37, 63, 0.64],
    look: { kind: 'ticket', event: 'Leeds Mobile', day: '22 Oct 2026', place: 'Leeds', tint: 'red' },
  },
  {
    id: 'paper', name: 'A paper on ethics and AI', group: 'stage', date: '2026-02-26', dateLabel: 'Feb 2026',
    meta: 'Research paper, SSRN, 2026',
    text: 'How should the people who design automated decisions weigh harm, benefit and their own responsibility? Shared on SSRN, which is a repository for research and not a peer-reviewed journal.',
    links: [{ label: 'Read it on SSRN', href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6153030' }],
    w: 142, h: 190, at: [72, 16, -4], small: [11, 72, 0.56],
    look: { kind: 'paper', title: 'Applying Normative Ethical Theories to AI Decision-Making' },
  },
  {
    id: 'textara', name: 'Textara', group: 'apps', date: '2026-03-05', dateLabel: 'Since Mar 2026',
    meta: 'Application, pre-release',
    text: 'A private reader for EPUB and PDF books that keeps everything on the device. Idea Threads connect a highlight in one book to a highlight in another.',
    links: [{ label: 'Open the project', href: '/projects/textara' }],
    w: 164, h: 164, at: [43, 12, -8], small: [65, 30, 0.54],
    look: { kind: 'art', art: 'threads', tint: 'green' },
  },
  {
    id: 'vitest', name: 'Merged into Vitest', group: 'tools', date: '2025-11-17', dateLabel: 'Nov 2025',
    meta: 'Open source, merged 17 November 2025',
    text: 'Stack traces in browser mode can use the external source maps that dependencies provide. It is one of my merged pull requests to projects that other people maintain.',
    links: [{ label: 'All contributions', href: '/open-source' }, { label: 'Pull request', href: 'https://github.com/vitest-dev/vitest/pull/9016' }],
    w: 212, h: 92, at: [17, 9, 6], small: [62, 84, 0.56],
    look: { kind: 'merge', repo: 'vitest-dev/vitest', number: '#9016' },
  },
]
