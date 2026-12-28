interface SectionTitleProps {
  children: string
  /** The same word in Kinyarwanda. */
  rw: string
  className?: string
}

function SectionTitle({ children, rw, className = 'text-earth dark:text-ember' }: SectionTitleProps) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4">
      <h2 className="text-[1.75rem] sm:text-4xl">{children}</h2>
      <p lang="rw" className={`text-lg font-medium sm:text-xl ${className}`}>
        {rw}
      </p>
    </div>
  )
}

export default SectionTitle
