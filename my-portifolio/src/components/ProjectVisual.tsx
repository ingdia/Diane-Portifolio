import type { Project } from '../data/projects'
import Imigongo from './Imigongo'
import { toned } from './patterns'

interface ProjectVisualProps {
  project: Project
  className?: string
  /** Shows a website inside a browser window on the project's own pattern. */
  framed?: boolean
}

function ProjectVisual({ project, className = '', framed = false }: ProjectVisualProps) {
  const { images, phone, links, turns, tone } = project

  if (!phone && !framed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={images[0]} alt="" loading="lazy" className="size-full object-cover object-top" />
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Imigongo turns={turns} palette={toned[tone]} size={144} className="absolute inset-0" />
      {phone ? (
        <div className="absolute inset-0 flex items-end justify-center gap-[5%]">
          {images.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className="aspect-[0.606] h-[88%] rounded-t-[1.5rem] border-x-[5px] border-t-[5px] border-ink bg-ink object-cover object-top"
            />
          ))}
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="w-[86%] overflow-hidden rounded-lg bg-ink shadow-[0_18px_40px_rgb(0_0_0/0.4)] ring-1 ring-white/30 md:w-[66%]">
            <p className="truncate px-4 py-1.5 text-center text-xs text-white/80">{new URL(links[0].href).hostname.replace('www.', '')}</p>
            <img src={images[0]} alt="" className="aspect-[16/10] w-full object-cover object-top" />
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectVisual
