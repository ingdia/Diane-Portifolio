import { Link } from 'react-router-dom'
import portrait from '../assets/diane.webp'
import Imigongo from '../components/Imigongo'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

const places = [
  { name: 'EarthEnable', role: 'Full-stack and mobile developer' },
  { name: 'VisionGuard', role: 'Chief Technology Officer' },
  { name: 'AuditInsight', role: 'Main web contributor' },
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
          <div className="relative z-10 md:w-[21rem] lg:w-[29rem] xl:w-[35rem]">
            <h1 className="text-[2.6rem] leading-[1.05]! lg:text-[3.25rem] xl:text-[3.75rem]">
              <span lang="rw">Muraho</span>, I’m <br />
              {profile.name}
            </h1>
            <div className="mt-6 grid gap-x-7 gap-y-3 border-t border-white/35 pt-5 xl:mt-7 xl:grid-cols-[10.5rem_1fr]">
              <p className="text-lg leading-snug font-semibold">Software engineer, web and mobile</p>
              <p className="text-lg text-clay">
                I build web and mobile apps for schools, families and small businesses in Rwanda, from the interface to
                the API.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 font-semibold sm:gap-x-6 xl:col-start-2">
                <Link to="/#projects" className="button bg-white text-ink hover:bg-clay">
                  See my projects
                </Link>
                {[
                  { label: 'GitHub', href: profile.github },
                  { label: 'LinkedIn', href: profile.linkedin },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 underline decoration-earth decoration-3 underline-offset-[7px] hover:decoration-ember"
                  >
                    {label}
                  </a>
                ))}
              </div>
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
