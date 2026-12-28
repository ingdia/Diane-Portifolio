import { Link } from 'react-router-dom'
import Imigongo from '../components/Imigongo'
import { contributions, contributionsAsOf } from '../data/projects'

function Contributions() {
  return (
    <section className="bg-clay py-16 text-ink md:py-24">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="section-title">My part in team projects</h2>
          <p className="mt-5 max-w-[42ch] text-lg">
            Most of this work was done with other people. The patterned part of each bar is my share of the commits.
          </p>
          <p className="mt-3 text-[15px]">Counted on GitHub on {contributionsAsOf}.</p>
        </div>
        <ul className="grid gap-7">
          {contributions.map(({ name, slug, mine, total, pulls }) => (
            <li key={name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <Link to={`/work/${slug}`} className="text-lg font-bold underline-offset-4 hover:underline">
                  {name}
                </Link>
                <p>
                  {mine} of {total} commits, {pulls} pull requests
                </p>
              </div>
              <div className="mt-2 h-9 bg-white">
                <div className="h-full" style={{ width: `${(mine / total) * 100}%` }}>
                  <Imigongo pattern="zigzag" size={36} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contributions
