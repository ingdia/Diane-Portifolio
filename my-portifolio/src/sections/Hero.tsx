import { Link } from 'react-router-dom'
import portrait from '../assets/diane.webp'
import Imigongo from '../components/Imigongo'
import { profile } from '../data/profile'

function Hero() {
  return (
    <section
      id="home"
      className="grid md:min-h-[min(calc(100svh-7rem),36rem)] md:grid-cols-[1.35fr_1fr] lg:grid-cols-[1.5fr_1fr_0.38fr]"
    >
      <div className="flex flex-col justify-center bg-earth px-5 py-12 text-white sm:px-8 md:py-16 md:pl-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:pr-16">
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem]">{profile.name}</h1>
        <p className="mt-5 max-w-[36ch] text-lg leading-normal sm:text-xl">
          I build software for Rwanda’s schools, families and small businesses.
        </p>
        <p className="mt-4 max-w-[52ch] text-white/85">
          Chief Technology Officer at VisionGuard, main web developer on AuditInsight, and software engineering student
          in Kigali.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 font-semibold">
          <Link to="/#work" className="bg-white px-5 py-2.5 text-ink hover:bg-clay">
            See my work
          </Link>
          <a href={`mailto:${profile.email}`} className="border border-white px-5 py-2.5 hover:bg-white hover:text-ink">
            Email me
          </a>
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
      <Imigongo pattern="diamonds" size={112} className="h-14 md:col-span-2 lg:col-span-1 lg:h-full" />
    </section>
  )
}

export default Hero
