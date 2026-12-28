import { Link } from 'react-router-dom'
import portrait from '../assets/diane.webp'
import Imigongo from '../components/Imigongo'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

const places = [
  { name: 'VisionGuard', role: 'Chief Technology Officer' },
  { name: 'AuditInsight', role: 'Main web contributor' },
  { name: 'SheCanCODE', role: 'Capstone developer' },
  { name: 'African Leadership University', role: 'BA Software Engineering' },
]

/** The outer two line up with the edges of the page, and the middle one stands in front. */
const windows = [
  { slug: 'dse-me', place: 'left-0 top-10 w-[40%] md:top-14 md:w-[36%]' },
  { slug: 'shecancode-web', place: 'right-0 top-10 w-[40%] md:top-14 md:w-[36%]' },
  { slug: 'auditinsight', place: 'left-[18%] top-0 w-[64%] md:left-[27%] md:w-[46%]' },
]

function Hero() {
  return (
    <section id="home">
      {/* Starts behind the header, which is see-through at the top of the page. */}
      <div id="hero" className="relative -mt-20 overflow-hidden bg-ink pt-20 text-white">
        <div className="wrap flex flex-col justify-center pt-10 md:min-h-[30rem] md:py-12">
          <div className="relative z-10 md:max-w-[21rem] lg:max-w-[30rem]">
            <h1 className="text-4xl lg:text-[3.25rem]">
              <span lang="rw">Muraho</span>, I’m <span className="whitespace-nowrap">{profile.name}</span>
            </h1>
            <p className="mt-4 text-lg font-semibold text-sky lg:text-2xl">Software engineer, web and mobile</p>
            <p className="mt-5 text-lg">
              I build web and mobile apps for schools, families and small businesses in Rwanda, from the interface to
              the API.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex md:grid lg:flex">
              <Link to="/#projects" className="button col-span-2 justify-center bg-white text-ink hover:bg-sky">
                See my projects
              </Link>
              <a href={profile.github} target="_blank" rel="noreferrer" className="button justify-center border-white/50! hover:border-white!">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button justify-center border-white/50! hover:border-white!">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <img
          src={portrait}
          alt="Diane Ingabire, wearing blue, in front of a wooden wall"
          fetchPriority="high"
          className="hero-portrait"
        />
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-32 bg-linear-to-b from-ink/85 to-transparent md:block" />

        <div className="relative h-36 overflow-hidden sm:h-48 md:h-56 lg:h-64">
          <Imigongo size={64} className="absolute inset-x-0 bottom-0 h-16! md:h-24!" />
          <div className="wrap h-full">
            <div className="relative h-full">
              {windows.map(({ slug, place }) => {
                const project = projects.find((item) => item.slug === slug)!
                return (
                  <Link
                    key={slug}
                    to={`/work/${slug}`}
                    aria-label={`See ${project.name}`}
                    className={`absolute overflow-hidden rounded-t-lg bg-soot shadow-[0_0_40px_rgb(0_0_0/0.6)] ring-1 ring-white/25 transition-transform duration-300 hover:-translate-y-2 ${place}`}
                  >
                    <span className="block truncate px-3 py-1 text-center text-[11px] text-white/85 md:text-xs">
                      {new URL(project.links[0].href).hostname.replace('www.', '')}
                    </span>
                    <img src={project.images[0]} alt="" className="aspect-[16/10] w-full object-cover object-top" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-mist dark:bg-soot">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-5 py-6 lg:grid-cols-4">
          {places.map(({ name, role }) => (
            <div key={name}>
              <dt className="font-semibold">{name}</dt>
              <dd className="text-[15px] text-ink/75 dark:text-white/75">{role}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Hero
