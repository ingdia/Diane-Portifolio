import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import { projects } from '../data/projects'
import { services } from '../data/services'

function Services() {
  return (
    <section id="services" className="wrap section">
      <SectionTitle rw="Serivisi">Services</SectionTitle>
      <p className="mt-4 max-w-[56ch] text-lg">What I can build for you or your team, with work you can look at first.</p>
      <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ name, summary, image, examples }) => (
          <li key={name} className="row-span-5 grid grid-rows-subgrid gap-0">
            <img
              src={image.src}
              alt={image.alt}
              width={800}
              height={600}
              loading="lazy"
              className="aspect-4/3 w-full rounded-xl border border-ink/15 object-cover dark:border-white/20"
            />
            <h3 className="mt-5 text-xl">{name}</h3>
            <p className="mt-2">{summary}</p>
            <p className="mt-3 text-[15px]">
              See{' '}
              {examples.map((slug, i) => (
                <Fragment key={slug}>
                  {i > 0 && ' and '}
                  <Link to={`/work/${slug}`} className="font-semibold underline underline-offset-4 hover:decoration-2">
                    {projects.find((project) => project.slug === slug)?.name}
                  </Link>
                </Fragment>
              ))}
            </p>
            <Link to="/#contact" state={{ service: name }} aria-label={`Ask about ${name}`} className="button button-line mt-5 justify-self-start">
              Ask about this
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Services
