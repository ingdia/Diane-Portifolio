import Imigongo from '../components/Imigongo'
import { profile } from '../data/profile'

function Contact() {
  return (
    <section id="contact" className="bg-blue text-white">
      <Imigongo pattern="diamonds" size={96} className="h-24" />
      <div className="wrap pt-16 pb-8 md:pt-24">
        <h2 className="section-title">Have a project or a role in mind?</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block text-[clamp(1.25rem,4.6vw,2.75rem)] leading-tight font-semibold underline decoration-2 underline-offset-8 hover:decoration-4"
        >
          {profile.email}
        </a>
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t-2 border-white pt-4">
          <p>{profile.name}, Kigali, Rwanda</p>
          <ul className="flex gap-6 font-semibold">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-block py-2 underline-offset-4 hover:underline">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-block py-2 underline-offset-4 hover:underline">
                LinkedIn
              </a>
            </li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default Contact
