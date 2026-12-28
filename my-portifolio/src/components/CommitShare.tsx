import Imigongo from './Imigongo'

function CommitShare({ mine, total }: { mine: number; total: number }) {
  return (
    <div className="mt-1.5 h-4 overflow-hidden rounded-sm bg-mist dark:bg-soot">
      <div className="h-full" style={{ width: `${(mine / total) * 100}%` }}>
        <Imigongo size={32} />
      </div>
    </div>
  )
}

export default CommitShare
