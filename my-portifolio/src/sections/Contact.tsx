import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import Imigongo from '../components/Imigongo'
import SectionTitle from '../components/SectionTitle'
import { profile } from '../data/profile'
import { services } from '../data/services'

const field = 'mt-1.5 w-full rounded-lg border border-white bg-white px-3.5 py-2.5 text-ink outline-offset-2'
const OTHER = 'A job or something else'

/** Opens the visitor's own email app with the message filled in. Nothing is sent from the site. */
function ContactForm({ service }: { service?: string }) {
  const [opened, setOpened] = useState(false)

  const write = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `${data.get('topic')}, from ${data.get('name')}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(String(data.get('message')))}`
    setOpened(true)
  }

  return (
    <form onSubmit={write} className="grid gap-5 sm:grid-cols-2">
      <label className="font-semibold">
        Your name
        <input name="name" required autoComplete="name" className={`${field} font-normal`} />
      </label>
      <label className="font-semibold">
        What it is about
        <select name="topic" defaultValue={service ?? services[0].name} className={`${field} h-[2.875rem] font-normal`}>
          {[...services.map(({ name }) => name), OTHER].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className="font-semibold sm:col-span-2">
        Your message
        <textarea name="message" required rows={5} className={`${field} block font-normal`} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="button bg-ink text-white hover:bg-white hover:text-ink">
          Write the email
        </button>
        <p role="status" className="mt-3 text-[15px]">
          {opened
            ? `Your email app should now be open. If it is not, write to ${profile.email}.`
            : 'This opens your email app with the message ready to send.'}
        </p>
      </div>
    </form>
  )
}

function Contact() {
  const { state } = useLocation()
  const service: string | undefined = state?.service

  return (
    <section id="contact" className="bg-blue text-white">
      <Imigongo size={56} className="h-14" />
      <div className="wrap pt-12 pb-6 md:pt-16">
        <SectionTitle rw="Nyandikira" className="text-white">
          Contact me
        </SectionTitle>
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
          <div className="md:pr-8">
            <p className="max-w-[40ch] text-lg">Tell me about your project, your team or the role you want to fill.</p>
            <dl className="mt-8">
              {[
                { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
                { label: 'LinkedIn', text: 'Diane Ingabire', href: profile.linkedin },
                { label: 'GitHub', text: 'ingdia', href: profile.github },
              ].map(({ label, text, href }) => (
                <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-white/40 py-3">
                  <dt>{label}</dt>
                  <dd>
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="font-semibold break-words underline underline-offset-4 hover:decoration-2">
                      {text}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[6rem_1fr] gap-4 border-y border-white/40 py-3">
                <dt>Based in</dt>
                <dd className="font-semibold">Kigali, Rwanda</dd>
              </div>
            </dl>
          </div>
          <ContactForm key={service} service={service} />
        </div>
        <footer className="mt-14 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/40 pt-5 text-[15px]">
          <p>{profile.name}, software engineer</p>
          <p>
            <span lang="rw">Murakoze</span>, thank you for visiting
          </p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
