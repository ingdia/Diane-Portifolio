import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual'
import SectionTitle from '../components/SectionTitle'
import Stack from '../components/Stack'
import TileBoard from '../components/TileBoard'
import { moreProjects, projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="wrap section">
      <SectionTitle rw="Imishinga">Projects</SectionTitle>

      {/* Subgrid keeps pictures, names and tools level across each row. */}
      <div className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {projects.filter(({ minor }) => !minor).map((project) => (
          <article key={project.slug} className="group relative row-span-3 grid grid-rows-subgrid gap-0">
            <ProjectVisual project={project} className="aspect-[16/10] rounded-xl border border-ink/15 dark:border-white/20" />
            <div className="mt-5 grid grid-cols-[4rem_1fr] gap-x-4">
              <TileBoard columns={2} rows={2} turns={project.turns} tileClass="group-hover:[rotate:90deg]" className="size-16 overflow-hidden rounded-lg" />
              <div>
                <h3 className="text-xl sm:text-2xl">
                  <Link to={`/work/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-blue dark:group-hover:text-sky">
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-1.5 leading-snug">{project.tagline}</p>
                <p className="mt-1.5 text-[15px] text-ink/75 dark:text-white/75">{project.role}</p>
              </div>
            </div>
            <div className="mt-3 pl-20">
              <Stack items={project.stack} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-16 text-2xl">More projects</h3>
      <ul className="mt-6 grid grid-cols-2 gap-x-6 lg:grid-cols-4">
        {projects
          .filter(({ minor }) => minor)
          .map(({ slug, name, tagline, stack }) => (
            <li key={slug} className="line">
              <Link to={`/work/${slug}`} className="group block h-full pt-3 pb-6">
                <span className="flex items-start justify-between gap-2 font-semibold group-hover:text-blue dark:group-hover:text-sky">
                  {name}
                  <ArrowRight size={18} aria-hidden className="mt-1 shrink-0" />
                </span>
                <span className="block text-[15px] leading-snug">{tagline}</span>
                <span className="mt-1 block text-sm text-ink/75 dark:text-white/75">{stack.slice(0, 2).join(', ')}</span>
              </Link>
            </li>
          ))}
        {moreProjects.map(({ name, summary, stack, href }) => (
          <li key={name} className="line">
            <a href={href} target="_blank" rel="noreferrer" className="group block h-full pt-3 pb-6">
              <span className="flex items-start justify-between gap-2 font-semibold group-hover:text-blue dark:group-hover:text-sky">
                {name}
                <ArrowUpRight size={18} aria-hidden className="mt-1 shrink-0" />
              </span>
              <span className="block text-[15px] leading-snug">{summary}</span>
              <span className="mt-1 block text-sm text-ink/75 dark:text-white/75">{stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects
