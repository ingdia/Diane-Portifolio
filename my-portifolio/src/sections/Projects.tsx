import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual'
import { tones } from '../components/tones'
import { moreProjects, projects } from '../data/projects'

const leads = projects.slice(0, 2)
const others = projects.slice(2)

function Projects() {
  return (
    <section id="work" className="wrap py-14 md:py-20">
      <h2 className="section-title">Work</h2>

      {/* The picture side starts exactly where the right column of the grid below starts. */}
      <div className="mt-7 grid gap-6 md:mt-9 lg:gap-8">
        {leads.map((project) => (
          <Link key={project.slug} to={`/work/${project.slug}`} className={`group grid lg:grid-cols-[calc(50%+1rem)_1fr] ${tones[project.tone]}`}>
            <div className="order-last flex flex-col p-6 sm:p-10 lg:order-none lg:p-12">
              <h3 className="text-2xl sm:text-3xl">{project.name}</h3>
              <p className="mt-3 max-w-[38ch] text-lg leading-snug">{project.tagline}</p>
              <p className="mt-6 font-semibold leading-snug lg:mt-auto lg:pt-8">{project.role}</p>
              <p className="mt-1 opacity-80">{project.stack.join(', ')}</p>
              <span className="mt-6 inline-flex items-center gap-2 self-start bg-white px-4 py-2.5 font-semibold text-ink group-hover:bg-clay">
                See the project
                <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <ProjectVisual project={project} className="aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]" frame="w-[86%]" />
          </Link>
        ))}
      </div>

      {/* Subgrid keeps names, summaries and roles level across each row. */}
      <div className="mt-6 grid gap-x-8 md:grid-cols-2 lg:mt-8">
        {others.map((project) => (
          <Link key={project.slug} to={`/work/${project.slug}`} className="group row-span-4 mb-12 grid grid-rows-subgrid gap-0 md:mb-16">
            <ProjectVisual project={project} className="aspect-[4/3]" />
            <h3 className="mt-5 flex items-center justify-between gap-4 text-xl sm:text-2xl group-hover:text-blue dark:group-hover:text-sky">
              {project.name}
              <ArrowRight aria-hidden className="size-6 shrink-0 transition-transform group-hover:translate-x-1" />
            </h3>
            <p className="mt-1.5 leading-snug">{project.tagline}</p>
            <p className="mt-1.5 text-[15px] text-ink/70 dark:text-white/70">{project.role}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-4 text-2xl md:mt-8">More projects</h2>
      <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {moreProjects.map(({ name, summary, stack, href }) => (
          <li key={name} className="border-t border-ink/30 dark:border-white/30">
            <a href={href} target="_blank" rel="noreferrer" className="group block h-full pt-3 pb-7">
              <span className="flex items-start justify-between gap-2 font-semibold group-hover:text-blue dark:group-hover:text-sky">
                {name}
                <ArrowUpRight size={18} aria-hidden className="mt-1 shrink-0" />
              </span>
              <span className="block text-[15px] leading-snug">{summary}</span>
              <span className="mt-1 block text-sm text-ink/70 dark:text-white/70">{stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects
