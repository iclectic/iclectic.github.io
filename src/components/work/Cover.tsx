import type { Cover as CoverData } from '@/data/projects'
import Art from './Art'

/** The picture that represents a project. It travels from the list to the project page. */
export default function Cover({ cover, eager = false }: { cover: CoverData; eager?: boolean }) {
  if (cover.kind === 'art') {
    return (
      <span className={`flex h-full w-full items-center justify-center tint-${cover.tint}`}>
        <Art art={cover.art} className="h-[78%] w-[78%]" />
      </span>
    )
  }
  const { shot } = cover
  const tall = shot.height > shot.width
  return (
    <span className={`flex h-full w-full justify-center overflow-hidden tint-${cover.tint} ${tall ? 'pt-[8%]' : 'items-end pl-[8%] pt-[8%]'}`}>
      {/* Files are already sized for this use, and the site is a static export. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={tall ? 'h-auto w-[52%] self-start rounded-t-2xl' : 'h-full w-full origin-bottom-right rounded-tl-lg object-cover object-left-top'}
      />
    </span>
  )
}
