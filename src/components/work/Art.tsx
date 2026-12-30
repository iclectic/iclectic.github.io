import type { ArtId } from '@/data/projects'

/** Flat drawings for work that has no screenshot yet. Decorative only. */
const ink = '#0e202e'
const paper = '#ffffff'

const drawings: Record<ArtId, React.ReactNode> = {
  fence: (
    <>
      <path d="M12 72h62" stroke={paper} strokeWidth="7" strokeLinecap="round" />
      <path d="M126 72h62" stroke={paper} strokeWidth="7" strokeLinecap="round" />
      <path d="M12 130h52" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeDasharray="1 15" />
      <rect x="88" y="26" width="24" height="24" rx="5" fill={ink} />
      <rect x="88" y="94" width="24" height="80" rx="5" fill={ink} />
      <circle cx="150" cy="72" r="19" fill={paper} />
      <circle cx="52" cy="130" r="19" fill={ink} />
    </>
  ),
  threads: (
    <>
      <rect x="22" y="34" width="66" height="104" rx="6" fill={paper} transform="rotate(-6 55 86)" />
      <rect x="112" y="62" width="66" height="104" rx="6" fill={paper} transform="rotate(5 145 114)" />
      <path d="M36 66h36M36 100h30" stroke={ink} strokeWidth="6" strokeLinecap="round" opacity=".22" />
      <path d="M126 92h36M126 142h28" stroke={ink} strokeWidth="6" strokeLinecap="round" opacity=".22" />
      <path d="M36 83h38" stroke="#f6c84b" strokeWidth="12" />
      <path d="M126 118h38" stroke="#f6c84b" strokeWidth="12" />
      <path d="M74 83c40-6 16 40 52 35" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  commute: (
    <>
      <circle cx="100" cy="100" r="66" fill="none" stroke={ink} strokeWidth="6" strokeDasharray="1 14" strokeLinecap="round" />
      <rect x="66" y="78" width="68" height="42" rx="12" fill={ink} />
      <path d="M78 92h18M104 92h18" stroke={paper} strokeWidth="9" strokeLinecap="round" />
      <circle cx="82" cy="122" r="9" fill={ink} stroke="#a9cbe6" strokeWidth="4" />
      <circle cx="118" cy="122" r="9" fill={ink} stroke="#a9cbe6" strokeWidth="4" />
      <circle cx="100" cy="34" r="14" fill={paper} />
      <circle cx="166" cy="100" r="14" fill={paper} />
      <circle cx="100" cy="166" r="14" fill={paper} />
      <circle cx="34" cy="100" r="14" fill="#f6c84b" />
    </>
  ),
  globe: (
    <>
      <circle cx="100" cy="100" r="70" fill={paper} />
      <path d="M30 100h140M100 30c-46 40-46 100 0 140M100 30c46 40 46 100 0 140" fill="none" stroke={ink} strokeWidth="5" />
      <circle cx="70" cy="68" r="12" fill="#e4644c" />
      <circle cx="136" cy="94" r="12" fill="#0d6857" />
      <circle cx="92" cy="140" r="12" fill="#f6c84b" />
    </>
  ),
  document: (
    <>
      <rect x="42" y="22" width="116" height="156" rx="8" fill={paper} />
      <rect x="58" y="40" width="84" height="28" rx="4" fill={ink} />
      <path d="M84 92h52M84 118h40M84 144h48" stroke={ink} strokeWidth="7" strokeLinecap="round" opacity=".25" />
      <path d="m58 92 5 6 10-12M58 118l5 6 10-12M58 144l5 6 10-12" fill="none" stroke="#0d6857" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  planner: (
    <>
      <rect x="28" y="34" width="60" height="132" rx="8" fill={paper} />
      <rect x="112" y="34" width="60" height="132" rx="8" fill={paper} />
      <rect x="38" y="46" width="40" height="28" rx="4" fill={ink} />
      <rect x="38" y="84" width="40" height="44" rx="4" fill="#e4644c" />
      <rect x="122" y="46" width="40" height="28" rx="4" fill={ink} />
      <rect x="122" y="110" width="40" height="44" rx="4" fill="#e4644c" />
      <path d="M84 106c18 0 14 26 32 26" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  voice: (
    <>
      <path d="M36 84v32M58 62v76M80 40v120M102 70v60M124 52v96M146 78v44M168 90v20" stroke={paper} strokeWidth="11" strokeLinecap="round" />
      <path d="M102 70v60" stroke={ink} strokeWidth="11" strokeLinecap="round" />
      <path d="M102 146v22" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <circle cx="102" cy="176" r="8" fill={ink} />
    </>
  ),
  rain: (
    <>
      <path d="M36 40l-10 34M64 40l-10 34M148 40l-10 34M176 40l-10 34M36 126l-10 34M64 126l-10 34M148 126l-10 34M176 126l-10 34" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="100" r="34" fill="#f6c84b" />
    </>
  ),
  film: (
    <>
      <rect x="24" y="80" width="86" height="86" rx="8" fill={paper} transform="rotate(-8 67 123)" />
      <rect x="54" y="58" width="86" height="86" rx="8" fill="#f6c84b" transform="rotate(-2 97 101)" />
      <rect x="86" y="36" width="86" height="86" rx="8" fill={ink} transform="rotate(5 129 79)" />
      <path d="m118 60 28 19-28 19z" fill={paper} />
    </>
  ),
  ticket: (
    <>
      <path d="M24 54h152v32a14 14 0 0 0 0 28v32H24v-32a14 14 0 0 0 0-28z" fill={paper} />
      <path d="M52 76h20v20H52zM52 106h20v18H52zM82 76h18v20H82zM82 106h18v18H82z" fill={ink} />
      <path d="m122 102 11 12 22-28" fill="none" stroke="#0d6857" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
}

export default function Art({ art, className }: { art: ArtId; className?: string }) {
  return (
    <svg data-art viewBox="0 0 200 200" className={className} aria-hidden="true">
      {drawings[art]}
    </svg>
  )
}
