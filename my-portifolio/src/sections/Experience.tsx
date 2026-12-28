import { Link } from 'react-router-dom'
import CommitShare from '../components/CommitShare'
import Imigongo from '../components/Imigongo'
import SectionTitle from '../components/SectionTitle'
import { timeline } from '../data/profile'
import { contributions, contributionsAsOf } from '../data/projects'

function Experience() {
  return (
    <section id="experience" className="wrap section">
      <SectionTitle rw="Uburambe">Experience</SectionTitle>
      <div className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2">
        <div className="grid grid-cols-[2rem_1fr] gap-x-6 md:pr-8">
          <div className="overflow-hidden rounded-lg">
            <Imigongo size={32} />
          </div>
          <ol className="grid gap-7">
            {timeline.map(({ when, what, where, detail }) => (
              <li key={what}>
                <p className="text-[15px] text-ink/75 dark:text-white/75">{when}</p>
                <h3 className="mt-0.5 text-lg">{what}</h3>
                <p>{where}</p>
                {detail && <p className="mt-1 text-[15px] text-ink/75 dark:text-white/75">{detail}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-2xl">My part in team projects</h3>
          <p className="mt-3 max-w-[56ch]">
            Most of this work was done with other people. The patterned part of each bar is my share of the commits,
            counted on GitHub on {contributionsAsOf}.
          </p>
          <ul className="mt-7 grid gap-6">
            {contributions.map(({ name, slug, mine, total, pulls }) => (
              <li key={name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <Link to={`/work/${slug}`} className="font-semibold underline-offset-4 hover:underline">
                    {name}
                  </Link>
                  <p className="text-[15px]">
                    {mine} of {total} commits, {pulls} pull requests
                  </p>
                </div>
                <CommitShare mine={mine} total={total} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Experience
