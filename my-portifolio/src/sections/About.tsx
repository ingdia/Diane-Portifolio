import { skills, timeline } from '../data/profile'

function About() {
  return (
    <section id="about" className="wrap py-14 md:py-20">
      <h2 className="section-title">About</h2>
      <div className="mt-8 grid gap-x-16 gap-y-14 md:mt-9 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <p className="text-lg leading-relaxed">
            I am a software engineer in Kigali. I work on the whole product, from the screen people touch to the API
            and the data behind it, on web and mobile.
          </p>
          <p className="mt-5">
            Before studying at African Leadership University, I taught ICT and computer science to secondary school
            students. Since 2021 I have also co-run Igikobwa, a savings and loans group of more than 15 members, where I
            keep the accounts.
          </p>
          <dl className="mt-10">
            {skills.map(({ area, tools }) => (
              <div key={area} className="border-t border-ink/30 py-3 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6 dark:border-white/30">
                <dt className="font-semibold">{area}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ol>
          {timeline.map(({ when, what, where, detail }) => (
            <li key={what} className="grid gap-x-8 border-t border-ink/30 py-5 sm:grid-cols-[10rem_1fr] dark:border-white/30">
              <p className="text-[15px] text-ink/75 dark:text-white/75">{when}</p>
              <div>
                <h3 className="text-lg">{what}</h3>
                <p className="mt-0.5">{where}</p>
                {detail && <p className="mt-1 text-[15px] text-ink/75 dark:text-white/75">{detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default About
