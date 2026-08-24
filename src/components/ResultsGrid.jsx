import JobCard from './JobCard'
import PlatformLinks from './PlatformLinks'

export default function ResultsGrid({ results, filters, onClear }) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <p className="font-display font-semibold text-ink">{results.total || results.vagas?.length} vagas encontradas</p>
          {results.resumo && <p className="text-sm text-muted mt-0.5">{results.resumo}</p>}
        </div>
        <button onClick={onClear} className="text-sm text-muted hover:text-ink transition-colors font-body shrink-0">← Nova busca</button>
      </div>
      <div className="mb-5">
        <PlatformLinks filters={filters} />
      </div>
      <div className="flex flex-col gap-3">
        {results.vagas?.map((vaga, i) => <JobCard key={vaga.id || i} vaga={vaga} index={i} />)}
      </div>
    </div>
  )
}
