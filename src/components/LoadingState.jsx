// LoadingState.jsx
export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-3 h-3 bg-signal rounded-full animate-pulse-dot" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
      <div className="text-center">
        <p className="font-display font-semibold text-ink text-lg">Buscando vagas</p>
        <p className="text-muted text-sm mt-1">Consultando Gupy, GitHub Brasil e outras fontes...</p>
      </div>
    </div>
  )
}
