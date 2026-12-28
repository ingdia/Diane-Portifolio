import type { Project } from '../data/projects'

interface ProjectVisualProps {
  project: Project
  className?: string
}

/** Screenshot that runs off the bottom edge of its panel. */
function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const { images, phone } = project

  if (phone) {
    return (
      <div className={`flex items-start justify-center gap-[5%] overflow-hidden ${className}`}>
        {images.map((src) => (
          <img key={src} src={src} alt="" className="w-[42%] max-w-72 rounded-t-3xl border-x-[6px] border-t-[6px] border-ink ring-1 ring-white/25" />
        ))}
      </div>
    )
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img src={images[0]} alt="" className="size-full rounded-tl-lg object-cover object-left-top" />
    </div>
  )
}

export default ProjectVisual
