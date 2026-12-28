import { Link } from 'react-router-dom'
import PortraitDiamond from '../components/PortraitDiamond'
import { profile } from '../data/profile'

const places = [
  { name: 'VisionGuard', role: 'Chief Technology Officer' },
  { name: 'AuditInsight', role: 'Main web contributor' },
  { name: 'SheCanCODE', role: 'Capstone developer' },
  { name: 'African Leadership University', role: 'BA Software Engineering' },
]

function Hero() {
  return (
    <section id="home">
      {/* Clips the bands of the diamond at the top and bottom. */}
      <div className="overflow-hidden">
        <div className="wrap grid gap-x-6 md:grid-cols-2">
          <div className="relative self-center py-10 md:pr-16 xl:pr-8">
            <h1 className="text-4xl lg:text-[3.25rem]">
              <span lang="rw">Muraho</span>, I’m <span className="whitespace-nowrap">{profile.name}</span>
            </h1>
            <p className="mt-4 text-lg font-semibold text-blue sm:text-2xl dark:text-sky">Software engineer, web and mobile</p>
            <p className="mt-5 max-w-[46ch] text-lg">
              I build web and mobile apps for schools, families and small businesses in Rwanda, from the interface to the
              API.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex md:grid lg:flex">
              <Link to="/#projects" className="button col-span-2 justify-center bg-blue text-white hover:bg-[#083c98]">
                See my projects
              </Link>
              <a href={profile.github} target="_blank" rel="noreferrer" className="button button-line justify-center">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button button-line justify-center">
                LinkedIn
              </a>
            </div>
          </div>
          <PortraitDiamond className="-mx-[16.5%] h-full w-[133%] overflow-visible" />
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
