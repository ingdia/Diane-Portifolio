import { useEffect } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import CommitShare from '../components/CommitShare'
import ProjectVisual from '../components/ProjectVisual'
import Stack from '../components/Stack'
import TileBoard from '../components/TileBoard'
import { contributions, projects } from '../data/projects'

function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]

  useEffect(() => {
    if (project) document.title = `${project.name}, by Diane Ingabire`
  }, [project])

  if (!project) return <Navigate to="/#projects" replace />

  const next = projects[(index + 1) % projects.length]
  const shares = contributions.filter((item) => item.slug === slug)
  const [mainLink, ...otherLinks] = project.links

  return (
    <main>
      <div className="wrap grid items-end gap-x-6 gap-y-6 py-10 md:grid-cols-2 md:py-14">
        <div className="md:pr-8">
          <TileBoard columns={2} rows={2} turns={project.turns} className="size-20 overflow-hidden rounded-lg" />
          <h1 className="mt-5 text-3xl sm:text-5xl">{project.name}</h1>
          <p className="mt-3 text-lg leading-snug sm:text-xl">{project.tagline}</p>
        </div>
        <div>
          <p className="font-semibold">{project.role}</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            <li>
              <a href={mainLink.href} target="_blank" rel="noreferrer" className="button bg-blue text-white hover:bg-[#083c98]">
                {mainLink.label}
                <ArrowUpRight size={18} aria-hidden />
              </a>
            </li>
            {otherLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className="button button-line">
                  {label}
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap">
        <ProjectVisual project={project} framed className="aspect-[4/3] rounded-2xl md:aspect-[2/1]" />
      </div>

      <div className="wrap section grid gap-x-6 gap-y-12 md:grid-cols-2">
        <div className="md:pr-8">
          {project.about.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-lg">
              {paragraph}
            </p>
          ))}
          <h2 className="mt-8 text-lg">Built with</h2>
          <div className="mt-3">
            <Stack items={project.stack} />
          </div>
          {shares.length > 0 && (
            <>
              <h2 className="mt-8 text-lg">My share of the commits</h2>
              {shares.map(({ name, mine, total }) => (
                <div key={name} className="mt-3">
                  <p>
                    {name}: {mine} of {total}
                  </p>
                  <CommitShare mine={mine} total={total} />
                </div>
              ))}
            </>
          )}
        </div>
        <div>
          <h2 className="text-2xl">What I built</h2>
          <ul className="mt-5">
            {project.built.map((item) => (
              <li key={item} className="line py-3.5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link to={`/work/${next.slug}`} className="group line block">
        <span className="wrap flex items-center gap-5 py-8">
          <TileBoard columns={2} rows={2} turns={next.turns} tileClass="group-hover:[rotate:90deg]" className="size-16 shrink-0 overflow-hidden rounded-lg" />
          <span className="mr-auto">
            <span className="block text-[15px]">Next project</span>
            <span className="block text-2xl font-semibold">{next.name}</span>
          </span>
          <ArrowRight aria-hidden className="size-7 shrink-0" />
        </span>
      </Link>
    </main>
  )
}

export default ProjectPage
