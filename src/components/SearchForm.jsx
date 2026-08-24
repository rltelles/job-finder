import { useState } from 'react'
import PlatformLinks from './PlatformLinks'

const CONTRATOS = ['Qualquer', 'CLT', 'PJ', 'Estágio', 'Freela']
const MODELOS = ['Qualquer', 'Presencial', 'Híbrido', 'Remoto']
const NIVEIS = ['Qualquer', 'Júnior', 'Pleno', 'Sênior', 'Especialista']

const selectClass =
  'px-4 py-2.5 font-body text-sm bg-panel border border-border rounded-xl focus:outline-none focus:border-signal-dim transition-colors cursor-pointer w-full'

function FilterField({ label, children }) {
  return (
    <label className="flex flex-col gap-1 flex-1 min-w-[140px]">
      <span className="text-[11px] font-mono text-muted">{label}</span>
      {children}
    </label>
  )
}

export default function SearchForm({ onSearch, loading }) {
  const [cargo, setCargo] = useState('')
  const [cidade, setCidade] = useState('')
  const [tipo, setTipo] = useState('Qualquer')
  const [modelo, setModelo] = useState('Qualquer')
  const [nivel, setNivel] = useState('Qualquer')

  function getFilters() {
    return {
      cargo: cargo.trim(),
      cidade: cidade.trim() || null,
      tipo: tipo === 'Qualquer' ? null : tipo,
      modelo: modelo === 'Qualquer' ? null : modelo,
      nivel: nivel === 'Qualquer' ? null : nivel,
    }
  }

  function handleSubmit() {
    if (!cargo.trim()) return
    onSearch(getFilters())
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative mb-4">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <input
          type="text"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Cargo ou área — ex: Engenheiro de Software"
          className="w-full pl-12 pr-4 py-4 text-lg font-body bg-panel border-2 border-border rounded-2xl focus:outline-none focus:border-signal-dim transition-colors placeholder:text-muted-2"
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-5">
        <FilterField label="Cidade">
          <input
            type="text"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Brasil (opcional)"
            className="px-4 py-2.5 font-body text-sm bg-panel border border-border rounded-xl focus:outline-none focus:border-signal-dim transition-colors placeholder:text-muted-2 w-full"
          />
        </FilterField>
        <FilterField label="Contrato">
          <select value={tipo} onChange={(e) => setTipo(e.target.value)} className={selectClass}>
            {CONTRATOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </FilterField>
        <FilterField label="Modelo">
          <select value={modelo} onChange={(e) => setModelo(e.target.value)} className={selectClass}>
            {MODELOS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </FilterField>
        <FilterField label="Nível">
          <select value={nivel} onChange={(e) => setNivel(e.target.value)} className={selectClass}>
            {NIVEIS.map((n) => <option key={n}>{n}</option>)}
          </select>
        </FilterField>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || !cargo.trim()}
        className="w-full py-4 bg-accent text-white font-display font-semibold text-lg rounded-lg hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
      >
        {loading ? 'Buscando vagas...' : 'Buscar vagas →'}
      </button>

      <PlatformLinks filters={getFilters()} disabled={!cargo.trim()} />
    </div>
  )
}
