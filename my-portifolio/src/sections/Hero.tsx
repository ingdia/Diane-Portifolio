import { Link } from 'react-router-dom'
import portrait from '../assets/diane.webp'
import TileBoard from '../components/TileBoard'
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
      <div className="wrap grid items-center gap-x-6 gap-y-10 py-10 md:grid-cols-2 md:py-14">
        <div className="md:pr-8">
          <h1 className="text-4xl lg:text-[3.25rem]">
            <span lang="rw">Muraho</span>, I’m <span className="whitespace-nowrap">{profile.name}</span>
          </h1>
          <p className="mt-4 text-lg font-semibold text-blue sm:text-2xl dark:text-sky">Software engineer, web and mobile</p>
          <p className="mt-5 max-w-[46ch] text-lg">
            I build web and mobile apps for schools, families and small businesses in Rwanda, from the interface to the
            API.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#projects" className="button bg-blue text-white hover:bg-[#083c98]">
              See my projects
            </Link>
            <a href={profile.github} target="_blank" rel="noreferrer" className="button button-line">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button button-line">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl">
          <TileBoard columns={8} rows={8} covered={(column, row) => column >= 2 && row < 6} />
          <img
            src={portrait}
            alt="Diane Ingabire, wearing blue, in front of a wooden wall"
            fetchPriority="high"
            className="absolute top-0 right-0 size-3/4 object-cover"
          />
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
