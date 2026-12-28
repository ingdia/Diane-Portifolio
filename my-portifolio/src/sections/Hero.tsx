import { Link } from 'react-router-dom'
import portrait from '../assets/diane.webp'
import Imigongo from '../components/Imigongo'
import { profile } from '../data/profile'

function Hero() {
  return (
    <section id="home">
      <h1 className="wrap pt-6 pb-6 text-[clamp(3.1rem,15vw,5.5rem)] sm:text-[min(8.9vw,8rem)] sm:text-nowrap! md:pt-8 md:pb-8">
        {profile.name}
      </h1>
      <div className="grid md:min-h-[min(calc(100svh-15rem),40rem)] md:grid-cols-[1.25fr_1.1fr] lg:grid-cols-[1.35fr_1.1fr_0.7fr]">
        <div className="flex flex-col justify-between gap-10 bg-earth px-5 py-10 text-white sm:px-8 md:py-12 md:pl-[max(2rem,calc((100vw-1320px)/2+2rem))]">
          <p className="display max-w-[19ch] text-[clamp(1.75rem,3.1vw,2.9rem)] leading-[1.12]!">
            I build software for Rwanda’s schools, families and small businesses.
          </p>
          <div>
            <p className="max-w-[44ch] text-lg leading-normal">
              Chief Technology Officer at VisionGuard, main web developer on AuditInsight, and software engineering
              student in Kigali.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 font-semibold">
              <Link to="/#work" className="bg-white px-6 py-3 text-ink hover:bg-clay">
                See my work
              </Link>
              <a href={`mailto:${profile.email}`} className="border-2 border-white px-6 py-2.5 hover:bg-white hover:text-ink">
                Email me
              </a>
            </div>
          </div>
        </div>
        <div className="relative aspect-square md:aspect-auto">
          <img
            src={portrait}
            alt="Diane Ingabire, wearing blue, in front of a wooden wall"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[50%_20%]"
          />
        </div>
        <Imigongo pattern="diamonds" size={190} className="h-28 md:col-span-2 lg:col-span-1 lg:h-full" />
      </div>
    </section>
  )
}

export default Hero
