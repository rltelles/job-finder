import { getPlatformLinks } from '../services/platformLinks'

export default function PlatformLinks({ filters, disabled }) {
  if (!filters?.cargo) return null

  return (
    <div className="mt-4">
      <p className="text-xs font-mono text-muted mb-2">Abrir a mesma busca em:</p>
      <div className="flex flex-wrap gap-2">
        {getPlatformLinks(filters).map((platform) => (
          <a
            key={platform.name}
            href={disabled ? undefined : platform.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={disabled}
            className={`px-3 py-2 text-sm font-display font-semibold rounded-lg border transition-all ${
              disabled
                ? 'opacity-40 pointer-events-none border-border text-muted'
                : 'bg-panel text-ink border-border hover:border-signal-dim'
            }`}
          >
            {platform.name}
          </a>
        ))}
      </div>
    </div>
  )
}
