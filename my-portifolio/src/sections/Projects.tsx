import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual'
import { tones } from '../components/tones'
import { moreProjects, projects } from '../data/projects'

// Tile widths on large screens, in twelfths. The first tile is always full width.
const spans = ['', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-12']

function Projects() {
  return (
    <section id="work" className="wrap py-16 md:py-24">
      <h2 className="section-title">Work</h2>
      <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {projects.map((project, i) => {
          const wide = i === 0 || i === projects.length - 1

          return (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className={`group flex flex-col ${tones[project.tone]} ${
                wide ? 'md:col-span-2 md:grid md:grid-cols-[1fr_1.35fr] lg:col-span-12' : spans[i]
              }`}
            >
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className={wide ? 'text-[clamp(1.9rem,3.6vw,3.25rem)]' : 'text-[clamp(1.75rem,2.6vw,2.4rem)]'}>{project.name}</h3>
                <p className="mt-3 max-w-[40ch] text-lg leading-snug">{project.tagline}</p>
                <p className={`mt-3 text-base opacity-85 ${wide ? 'md:mt-auto md:pt-10' : ''}`}>{project.role}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold underline-offset-4 group-hover:underline">
                  Read more
                  <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <ProjectVisual project={project} className={
                  project.phone
                    ? `mx-6 max-h-60 sm:mx-8 sm:max-h-72 ${wide ? 'md:mt-8 md:max-h-96 md:self-end' : ''}`
                    : `ml-6 h-60 sm:ml-8 sm:h-72 ${wide ? 'md:mt-8 md:ml-0 md:h-96' : ''}`
                } />
            </Link>
          )
        })}
      </div>

      <h2 className="mt-20 text-[clamp(1.6rem,3vw,2.4rem)] md:mt-28">More projects</h2>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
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
