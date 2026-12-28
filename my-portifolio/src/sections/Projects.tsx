import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual'
import { tones } from '../components/tones'
import { moreProjects, projects } from '../data/projects'

const leads = projects.slice(0, 2)
const others = projects.slice(2)

function Projects() {
  return (
    <section id="work" className="wrap py-16 md:py-24">
      <h2 className="section-title">Work</h2>

      {/* The picture side starts exactly where the right column of the grid below starts. */}
      <div className="mt-8 grid gap-6 md:mt-12 lg:gap-8">
        {leads.map((project) => (
          <Link key={project.slug} to={`/work/${project.slug}`} className={`group grid lg:grid-cols-[calc(50%+1rem)_1fr] ${tones[project.tone]}`}>
            <div className="order-last flex flex-col p-6 sm:p-10 lg:order-none lg:p-12">
              <h3 className="text-[clamp(2.1rem,4.2vw,3.75rem)]">{project.name}</h3>
              <p className="mt-4 max-w-[30ch] text-xl leading-snug sm:text-2xl">{project.tagline}</p>
              <p className="mt-6 text-lg leading-snug lg:mt-auto lg:pt-8">{project.role}</p>
              <p className="mt-1 opacity-80">{project.stack.join(', ')}</p>
              <span className="mt-7 inline-flex items-center gap-2 self-start bg-white px-5 py-3 font-semibold text-ink group-hover:bg-clay">
                See the project
                <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <ProjectVisual project={project} className="aspect-[4/3] lg:aspect-auto lg:min-h-[33rem]" frame="w-[86%]" />
          </Link>
        ))}
      </div>

      {/* Subgrid keeps names, summaries and roles level across each row. */}
      <div className="mt-6 grid gap-x-8 md:grid-cols-2 lg:mt-8">
        {others.map((project) => (
          <Link key={project.slug} to={`/work/${project.slug}`} className="group row-span-4 mb-12 grid grid-rows-subgrid gap-0 md:mb-16">
            <ProjectVisual project={project} className="aspect-[4/3]" />
            <h3 className="mt-6 flex items-start justify-between gap-4 text-[clamp(1.6rem,2.7vw,2.4rem)] group-hover:text-blue dark:group-hover:text-sky">
              {project.name}
              <ArrowRight aria-hidden className="mt-0.5 size-8 shrink-0 transition-transform group-hover:translate-x-1" />
            </h3>
            <p className="mt-2 text-xl leading-snug">{project.tagline}</p>
            <p className="mt-2 text-ink/75 dark:text-white/75">{project.role}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-8 text-[clamp(1.6rem,3vw,2.4rem)] md:mt-12">More projects</h2>
      <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {moreProjects.map(({ name, summary, stack, href }) => (
          <li key={name} className="border-t-2 border-ink dark:border-white/60">
            <a href={href} target="_blank" rel="noreferrer" className="group block h-full pt-3 pb-7">
              <span className="flex items-start justify-between gap-2 text-lg font-bold group-hover:text-blue dark:group-hover:text-sky">
                {name}
                <ArrowUpRight size={20} aria-hidden className="mt-1 shrink-0" />
              </span>
              <span className="block leading-snug">{summary}</span>
              <span className="mt-1 block text-[15px] text-ink/70 dark:text-white/70">{stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects
