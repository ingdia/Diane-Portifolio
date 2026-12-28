import { Link } from 'react-router-dom'
import Imigongo from './Imigongo'
import { sections } from './sections'

function Navbar({ active }: { active: string }) {
  return (
    <nav aria-label="Main" className="mr-2 hidden items-center gap-1 md:flex">
      {sections.map(({ id, label }) => {
        const current = active === id ? 'true' : undefined

        if (id === 'contact') {
          return (
            <Link key={id} to="/#contact" aria-current={current} className="button ml-3 bg-blue py-2! text-white hover:bg-[#083c98]">
              {label}
            </Link>
          )
        }
        return (
          <Link key={id} to={`/#${id}`} aria-current={current} className="group relative px-3 py-3 font-medium lg:px-4">
            {label}
            {/* A strip of imigongo opens under the section you are in, or point at. */}
            <span
              className={`absolute inset-x-3 bottom-1 h-2 overflow-hidden transition-transform duration-300 group-hover:scale-x-100 lg:inset-x-4 ${
                current ? 'scale-x-100' : 'scale-x-0'
              }`}
            >
              <Imigongo size={16} />
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

export default Navbar
