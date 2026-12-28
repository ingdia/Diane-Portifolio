import Imigongo from '../components/Imigongo'
import { profile } from '../data/profile'

function Contact() {
  return (
    <section id="contact" className="bg-blue text-white">
      <Imigongo pattern="diamonds" size={56} className="h-14" />
      <div className="wrap pt-12 pb-6 md:pt-16">
        <h2 className="section-title">Have a project or a role in mind?</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-4 inline-block text-lg font-semibold underline underline-offset-4 hover:decoration-2 sm:text-xl"
        >
          {profile.email}
        </a>
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/50 pt-4 text-[15px]">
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
