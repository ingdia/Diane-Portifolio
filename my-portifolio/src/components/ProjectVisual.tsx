import type { Project } from '../data/projects'
import Imigongo from './Imigongo'
import { toned } from './patterns'

interface ProjectVisualProps {
  project: Project
  className?: string
  /** Width of the browser frame inside the panel. */
  frame?: string
}

/** The same frame for every project: a browser or two phones on an imigongo panel. */
function ProjectVisual({ project, className = '', frame = 'w-[84%]' }: ProjectVisualProps) {
  const { images, phone, links, pattern, tone } = project
  const lift = 'transition-transform duration-300 group-hover:-translate-y-2'

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Imigongo pattern={pattern} palette={toned[tone]} size={pattern === 'diamonds' ? 200 : 170} className="absolute inset-0" />
      {phone ? (
        <div className="absolute inset-0 flex items-end justify-center gap-[5%]">
          {images.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`aspect-[0.606] h-[88%] rounded-t-[1.75rem] border-x-[7px] border-t-[7px] border-ink bg-ink object-cover object-top ring-1 ring-white/30 ${lift}`}
            />
          ))}
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className={`${frame} overflow-hidden rounded-lg bg-ink shadow-[0_18px_40px_rgb(0_0_0/0.45)] ring-1 ring-white/30 ${lift}`}>
            <p className="truncate px-4 py-1.5 text-center text-[13px] text-white/80">{new URL(links[0].href).hostname.replace('www.', '')}</p>
            <img src={images[0]} alt="" className="aspect-[16/10] w-full object-cover object-top" />
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectVisual
