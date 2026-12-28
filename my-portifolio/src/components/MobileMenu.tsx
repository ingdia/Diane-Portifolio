import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import Imigongo from './Imigongo'
import { sections } from './sections'

interface MobileMenuProps {
  active: string
  onClose: () => void
}

function MobileMenu({ active, onClose }: MobileMenuProps) {
  return (
    <div id="mobile-menu" className="absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col overflow-y-auto bg-ink text-white md:hidden">
      <nav aria-label="Main" className="wrap pt-4">
        {sections.map(({ id, label, rw }) => (
          <Link
            key={id}
            to={`/#${id}`}
            onClick={onClose}
            aria-current={active === id ? 'true' : undefined}
            className="flex items-baseline justify-between gap-4 border-b border-white/20 py-4 text-2xl font-semibold aria-[current]:text-sky"
          >
            {label}
            <span lang="rw" className="text-base font-medium text-ember">
              {rw}
            </span>
          </Link>
        ))}
      </nav>
      <div className="wrap mt-auto grid grid-cols-3 gap-3 pt-8 pb-6">
        {[
          { label: 'Email', href: `mailto:${profile.email}` },
          { label: 'GitHub', href: profile.github },
          { label: 'LinkedIn', href: profile.linkedin },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="button justify-center border-white/50! px-2!"
          >
            {label}
          </a>
        ))}
      </div>
      <Imigongo size={56} className="h-14! shrink-0" />
    </div>
  )
}

export default MobileMenu
