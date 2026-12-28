import SectionTitle from '../components/SectionTitle'
import TileBoard from '../components/TileBoard'
import { usePattern } from '../context/PatternContext'
import { skills } from '../data/profile'

function About() {
  const { mix, reset } = usePattern()

  return (
    <section id="about" className="wrap section">
      <SectionTitle rw="Ibinyerekeye">About me</SectionTitle>
      <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
        <div className="md:pr-8">
          <p className="text-lg">
            I am a software engineer in Kigali. I work on the whole product, from the screen people touch to the API
            and the data behind it.
          </p>
          <p className="mt-4">
            Before studying at African Leadership University, I taught ICT and computer science to secondary school
            students. Since 2021 I have also co-run Igikobwa, a savings and loans group of more than 15 members, where I
            keep the accounts.
          </p>
        </div>
        <dl>
          {skills.map(({ area, tools }) => (
            <div key={area} className="line grid grid-cols-[8.5rem_1fr] gap-4 py-2.5 last:border-b">
              <dt className="font-semibold">{area}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-14 grid items-center gap-x-6 gap-y-8 md:mt-16 md:grid-cols-2">
        <div className="md:pr-8">
          <h3 className="text-2xl">One tile makes every pattern here</h3>
          <p className="mt-3">
            Imigongo is wall art from eastern Rwanda. Women shape it in raised lines from cow dung and ash, then paint
            it, often in black, white and earth red.
          </p>
          <p className="mt-3">
            I drew one tile of it in code. Turned four ways, that tile makes every pattern on this site, and each of my
            projects has its own. Touch a tile to make yours, and the borders of the page will follow.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={mix} className="button bg-blue text-white hover:bg-[#083c98]">
              Mix the tiles
            </button>
            <button type="button" onClick={reset} className="button button-line">
              Start again
            </button>
          </div>
        </div>
        <TileBoard columns={8} rows={4} className="w-full overflow-hidden rounded-2xl" />
      </div>
    </section>
  )
}

export default About
