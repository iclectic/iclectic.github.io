import Art from '@/components/work/Art'
import type { Thing } from '@/data/things'
import styles from './Table.module.css'

/** What an object looks like. The button around it carries the name. */
export default function ThingFace({ thing }: { thing: Thing }) {
  const { look } = thing

  switch (look.kind) {
    case 'image':
      return (
        // Files are already sized for this use, and the site is a static export.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={look.src} alt="" draggable={false} decoding="async" className={`${styles.image} ${styles[look.fit]}`} />
      )
    case 'art':
      return (
        <span className={`${styles.tile} tint-${look.tint}`}>
          <Art art={look.art} className="h-full w-full" />
        </span>
      )
    case 'ticket':
      return (
        <span className={`${styles.ticket} tint-${look.tint}`}>
          <span className={styles.ticketMain}>
            <strong>{look.event}</strong>
            <span>{look.place}</span>
          </span>
          <span className={styles.ticketStub}>
            <strong>{look.day.split(' ')[0]}</strong>
            <span>{look.day.split(' ').slice(1).join(' ')}</span>
          </span>
        </span>
      )
    case 'badge':
      return (
        <span className={`${styles.badge} tint-${look.tint}`}>
          <strong>{look.top}</strong>
          <span>{look.bottom}</span>
        </span>
      )
    case 'paper':
      return (
        <span className={styles.paper}>
          <strong>{look.title}</strong>
          <span className={styles.rule} />
          <span className={styles.rule} />
          <span className={styles.rule} />
          <span className={styles.rule} style={{ width: '62%' }} />
        </span>
      )
    case 'merge':
      return (
        <span className={styles.merge}>
          <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4">
            <circle cx="6" cy="5" r="2.6" />
            <circle cx="6" cy="19" r="2.6" />
            <circle cx="18" cy="13" r="2.6" />
            <path d="M6 7.6v8.8M6 8c1 4 5 5 9.4 5" />
          </svg>
          <span>
            <strong>Merged</strong>
            <span>
              {look.repo} {look.number}
            </span>
          </span>
        </span>
      )
  }
}
