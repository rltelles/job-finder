const NIVEL_COLORS = {
  'Júnior': 'bg-signal/[0.08] text-signal border-signal/25',
  'Pleno': 'bg-accent/[0.08] text-accent border-accent/25',
  'Sênior': 'bg-signal-dim/[0.08] text-signal-dim border-signal-dim/25',
  'Especialista': 'bg-ink/[0.04] text-ink border-border',
  'Não especificado': 'bg-raised text-muted-2 border-border',
}

export default function JobCard({ vaga, index }) {
  const nivelClass = NIVEL_COLORS[vaga.nivel] || NIVEL_COLORS['Não especificado']

  return (
    <div
      className="animate-fade-up bg-panel border border-border rounded-2xl p-5 hover:border-signal-dim hover:shadow-md transition-all"
      style={{ animationDelay: `${index * 0.07}s`, opacity: 0, animationFillMode: 'forwards' }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-ink text-lg leading-tight mb-1 truncate">{vaga.titulo}</h3>
          <p className="text-muted font-body text-sm font-medium">
            {vaga.empresa}
            {vaga.fonte && <span className="text-muted/70 font-mono text-xs ml-2">· {vaga.fonte}</span>}
          </p>
        </div>
        <span className={`shrink-0 text-xs font-mono px-2.5 py-1 rounded-lg border font-medium ${nivelClass}`}>{vaga.nivel}</span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3 text-sm text-muted">
        <span className="flex items-center gap-1.5">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          {vaga.localizacao}
        </span>
        <span className="flex items-center gap-1.5">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          {vaga.tipo}
        </span>
        <span className="flex items-center gap-1.5">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          {vaga.publicado}
        </span>
      </div>

      <p className="text-sm text-ink/70 leading-relaxed mb-4 line-clamp-2">{vaga.descricao}</p>

      {vaga.habilidades?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {vaga.habilidades.slice(0, 5).map((skill) => (
            <span key={skill} className="text-xs font-mono bg-raised text-muted border border-border px-2 py-0.5 rounded-full">{skill}</span>
          ))}
          {vaga.habilidades.length > 5 && <span className="text-xs text-muted/60">+{vaga.habilidades.length - 5}</span>}
        </div>
      )}

      <a
        href={vaga.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-display font-semibold text-white bg-accent px-4 py-2 rounded-lg hover:bg-accent-hover transition-all"
      >
        Candidatar-se
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 7h10v10M7 17 17 7"/></svg>
      </a>
    </div>
  )
}
