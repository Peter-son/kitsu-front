import { LIMITES, podeAvancar, type PageQuery } from '../domain/pagination'

type PaginationProps = {
  limit: number
  offset: number
  count: number
  invalid?: boolean
  onChange: (page: PageQuery) => void
}

export function Pagination({ limit, offset, count, invalid = false, onChange }: PaginationProps) {
  const canPrev = !invalid && offset > 0
  const canNext = !invalid && podeAvancar({ limit, offset }, count)
  const status = count === 0 ? 'Nenhum item nesta página' : `Itens ${offset + 1}–${offset + count}`

  return (
    <nav className="pager" aria-label="Paginação">
      <label className="field">
        <span>Itens por página</span>
        <select
          value={invalid ? '' : String(limit)}
          onChange={(event) => {
            const next = Number(event.target.value)
            if (!(LIMITES as readonly number[]).includes(next)) {
              return
            }
            onChange({ limit: next, offset: 0 })
          }}
        >
          {invalid ? <option value="">Selecione</option> : null}
          {LIMITES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      {invalid ? null : <p className="pager-status">{status}</p>}
      <div className="pager-actions">
        <button
          type="button"
          className="secondary"
          disabled={!canPrev}
          onClick={() => onChange({ limit, offset: Math.max(0, offset - limit) })}
        >
          Anterior
        </button>
        <button
          type="button"
          disabled={!canNext}
          onClick={() => onChange({ limit, offset: offset + limit })}
        >
          Próxima
        </button>
      </div>
    </nav>
  )
}
