function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-mist px-2.5 py-0.5 text-sm text-[#1f3a6e] dark:bg-soot dark:text-sky">
          {item}
        </li>
      ))}
    </ul>
  )
}

export default Stack
