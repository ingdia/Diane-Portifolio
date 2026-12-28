import { useEffect } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Imigongo from '../components/Imigongo'
import ProjectVisual from '../components/ProjectVisual'
import { tones } from '../components/tones'
import { contributions, projects } from '../data/projects'

function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]

  useEffect(() => {
    if (project) document.title = `${project.name}, by Diane Ingabire`
  }, [project])

  if (!project) return <Navigate to="/#work" replace />

  const next = projects[(index + 1) % projects.length]
  const shares = contributions.filter((item) => item.slug === slug)
  const [mainLink, ...otherLinks] = project.links

  return (
    <main>
      <div className={tones[project.tone]}>
        <div className="wrap pt-12 md:pt-20">
          <h1 className="text-[clamp(2.4rem,8vw,6.5rem)]">{project.name}</h1>
          <div className="mt-6 grid gap-x-16 gap-y-6 md:grid-cols-[1.4fr_1fr]">
            <p className="max-w-[32ch] text-2xl leading-snug sm:text-3xl">{project.tagline}</p>
            <div>
              <p className="text-lg">{project.role}</p>
              <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
                <li>
                  <a href={mainLink.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white px-5 py-3 text-ink hover:underline">
                    {mainLink.label}
                    <ArrowUpRight size={18} aria-hidden />
                  </a>
                </li>
                {otherLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-2 underline underline-offset-4 hover:decoration-2">
                      {label}
                      <ArrowUpRight size={17} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <ProjectVisual project={project} className="mt-12 aspect-[4/3] md:mt-16 md:aspect-[2/1] md:max-h-[46rem] md:w-full" frame="w-[86%] md:w-[62%] md:max-w-[62rem]" />
      </div>

      <div className="wrap grid gap-x-16 gap-y-12 py-16 md:grid-cols-[1.6fr_1fr] md:py-24">
        <div>
          {project.about.map((paragraph) => (
            <p key={paragraph} className="mb-5 max-w-[60ch] text-xl leading-relaxed">
              {paragraph}
            </p>
          ))}
          <h2 className="mt-12 text-3xl">What I built</h2>
          <ul className="mt-5 max-w-[64ch]">
            {project.built.map((item) => (
              <li key={item} className="border-t-2 border-ink py-4 dark:border-white/60">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <aside className="grid content-start gap-10">
          <div>
            <h2 className="text-2xl">Built with</h2>
            <p className="mt-3 text-lg">{project.stack.join(', ')}</p>
          </div>
          {shares.length > 0 && (
            <div>
              <h2 className="text-2xl">My share of the commits</h2>
              {shares.map(({ name, mine, total }) => (
                <div key={name} className="mt-4">
                  <p>
                    {name}: {mine} of {total}
                  </p>
                  <div className="mt-1.5 h-9 bg-clay">
                    <div className="h-full" style={{ width: `${(mine / total) * 100}%` }}>
                      <Imigongo pattern="zigzag" size={36} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>

      <Link to={`/work/${next.slug}`} className="group block border-t-2 border-ink dark:border-white/60">
        <span className="wrap flex items-center justify-between gap-6 py-10 md:py-14">
          <span>
            <span className="block text-lg">Next project</span>
            <span className="display block text-[clamp(1.9rem,5vw,3.75rem)]">{next.name}</span>
          </span>
          <ArrowRight aria-hidden className="size-10 shrink-0 transition-transform group-hover:translate-x-2 md:size-14" />
        </span>
      </Link>
    </main>
  )
}

export default ProjectPage
