import SearchForm from './components/SearchForm'
import ResultsGrid from './components/ResultsGrid'
import LoadingState from './components/LoadingState'
import { useJobSearch } from './hooks/useJobSearch'

export default function App() {
  const { results, filters, loading, error, search, clear } = useJobSearch()

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-border bg-paper/85 backdrop-blur-[10px] sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-panel border-2 border-signal rounded-lg flex items-center justify-center">
              <span className="text-accent font-display font-black text-sm">JF</span>
            </div>
            <span className="font-display font-bold text-ink text-lg tracking-tight">JobFinder</span>
          </div>
          <span className="text-xs font-mono text-muted bg-panel px-2 py-1 rounded-lg border border-border">
            Gupy · GitHub BR · Himalayas
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {!results && !loading && (
          <div className="text-center mb-10 animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-signal/[0.08] text-signal font-mono text-[12.5px] tracking-[0.06em] uppercase px-3 py-1.5 rounded-full mb-5 border border-signal/25">
              <span className="w-1.5 h-1.5 rounded-full bg-signal animate-status-pulse" />
              Vagas em português • sem chave de API
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-ink leading-[1.08] tracking-tight mb-4">
              Encontre sua<br />
              <span className="text-accent">próxima vaga</span>
            </h1>
            <p className="text-muted text-lg font-body mt-4 max-w-lg mx-auto">
              Junta vagas da Gupy, GitHub Brasil, Himalayas, Remotive e Jobicy. LinkedIn, Indeed e Google abrem a busca oficial.
            </p>
          </div>
        )}

        {!results && !loading && (
          <SearchForm onSearch={search} loading={loading} />
        )}

        {loading && <LoadingState />}

        {error && !loading && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-accent/[0.06] border border-accent/20 rounded-2xl p-6 text-center">
              <p className="font-display font-semibold text-accent mb-1">Ocorreu um erro</p>
              <p className="text-sm text-muted mb-4">{error}</p>
              <button onClick={clear} className="text-sm font-body text-accent underline underline-offset-2">
                Tentar novamente
              </button>
            </div>
          </div>
        )}

        {results && !loading && (
          <ResultsGrid results={results} filters={filters} onClear={clear} />
        )}
      </main>

      <footer className="border-t border-border mt-16 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-xs font-mono text-muted-2">
          JobFinder • Fontes:{' '}
          <a href="https://portal.gupy.io" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted">Gupy</a>
          {' · '}
          <a href="https://github.com/backend-br/vagas" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted">GitHub BR</a>
          {' · '}
          <a href="https://himalayas.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted">Himalayas</a>
          {' · '}
          <a href="https://remotive.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted">Remotive</a>
          {' · '}
          <a href="https://jobicy.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted">Jobicy</a>
        </div>
      </footer>
    </div>
  )
}
