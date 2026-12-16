import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { MediaList } from '../components/MediaList'
import { Page } from '../components/Page'
import { Pagination } from '../components/Pagination'
import { QueryPanel } from '../components/QueryPanel'
import { fieldsFor, isChoice, type Choice, type FilterField } from '../domain/filters'
import { LIMITE_PADRAO, definirPaginacao, paginacaoDaUrl, textoConsulta, type PageQuery } from '../domain/pagination'
import { validarFiltro } from '../domain/validation'
import { useApi } from '../hooks/useApi'
import { filterMedia } from '../services/kitsuApi'

const VALUE_LABELS: Record<string, string> = {
  winter: 'Inverno',
  spring: 'Primavera',
  summer: 'Verão',
  fall: 'Outono',
  current: 'Em andamento',
  finished: 'Concluído',
  tba: 'A anunciar',
  unreleased: 'Não lançado',
  upcoming: 'Em breve',
}

export function FilterPage() {
  const [params, setParams] = useSearchParams()
  const escolhaParam = params.get('escolha') ?? ''
  const atributoParam = params.get('atributo') ?? ''
  const valorParam = params.get('valor') ?? ''
  const [escolha, setEscolha] = useState<Choice>(isChoice(escolhaParam) ? escolhaParam : 'anime')
  const [atributo, setAtributo] = useState(selectedAttribute(escolha, atributoParam))
  const [valor, setValor] = useState(valorParam)
  const [formError, setFormError] = useState<string | null>(null)

  useEffect(() => {
    const nextChoice = isChoice(escolhaParam) ? escolhaParam : 'anime'
    setEscolha(nextChoice)
    setAtributo(selectedAttribute(nextChoice, atributoParam))
    setValor(valorParam)
  }, [escolhaParam, atributoParam, valorParam])

  const queryReady = isChoice(escolhaParam) && atributoParam !== '' && valorParam !== ''
  const validationError = queryReady ? validarFiltro(escolhaParam, atributoParam, valorParam) : null
  const { error: pageError, page } = paginacaoDaUrl(params)
  const { limit, offset } = page
  const loader = useCallback(
    (signal: AbortSignal) => filterMedia(escolhaParam, atributoParam, valorParam, { limit, offset }, signal),
    [escolhaParam, atributoParam, valorParam, limit, offset],
  )
  const state = useApi(queryReady && validationError === null && pageError === null, loader)
  const fields = fieldsFor(escolha)
  const field = fields.find((item) => item.id === atributo) ?? fields[0]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validation = validarFiltro(escolha, atributo, valor.trim())
    setFormError(validation)
    if (validation) {
      return
    }
    const next = new URLSearchParams()
    next.set('escolha', escolha)
    next.set('atributo', atributo)
    next.set('valor', valor.trim())
    setParams(definirPaginacao(next, { limit: pageError ? LIMITE_PADRAO : limit, offset: 0 }))
  }

  function changePage(next: PageQuery) {
    setParams(definirPaginacao(params, next))
  }

  function changeChoice(next: string) {
    if (!isChoice(next)) {
      return
    }
    setEscolha(next)
    setAtributo(selectedAttribute(next, atributo))
    setValor('')
    setFormError(null)
  }

  const endpoint =
    queryReady && validationError === null && pageError === null
      ? textoConsulta(`/filtrando/${escolhaParam}/${atributoParam}/${valorParam}`, page)
      : 'GET /desafio/filtrando/{escolha}/{atributo}/{valor}'

  return (
    <Page
      title="Filtro"
      lede="A ordem enviada é escolha, atributo e valor. O resultado traz 10, 15 ou 20 itens por página. Em mangás, parte dos campos específicos pode não aparecer."
      endpoint={endpoint}
    >
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span>Escolha</span>
          <select
            value={escolha}
            onChange={(event) => changeChoice(event.target.value)}
          >
            <option value="anime">Anime</option>
            <option value="manga">Mangá</option>
          </select>
        </label>
        <label className="field">
          <span>Atributo</span>
          <select
            value={atributo}
            onChange={(event) => {
              setAtributo(event.target.value)
              setValor('')
              setFormError(null)
            }}
          >
            {fields.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <ValueField field={field} valor={valor} onChange={setValor} />
        <button type="submit">Consultar</button>
        <p className="hint">Exemplo de anime: categoria adventure. Exemplo de mangá: quantidade de capítulos 4.</p>
        {formError ? (
          <p className="panel panel-error" role="alert">
            {formError}
          </p>
        ) : null}
      </form>
      {queryReady && validationError ? (
        <p className="panel panel-error" role="alert">
          {validationError}
        </p>
      ) : null}
      {queryReady && validationError === null && pageError ? (
        <>
          <p className="panel panel-error" role="alert">
            {pageError}
          </p>
          <Pagination invalid limit={limit} offset={offset} count={0} onChange={changePage} />
        </>
      ) : null}
      {queryReady && validationError === null && pageError === null ? (
        <QueryPanel state={state}>
          {(items) => (
            <>
              <Pagination limit={limit} offset={offset} count={items.length} onChange={changePage} />
              <MediaList items={items} />
            </>
          )}
        </QueryPanel>
      ) : null}
    </Page>
  )
}

function ValueField({
  field,
  valor,
  onChange,
}: {
  field: FilterField | undefined
  valor: string
  onChange: (value: string) => void
}) {
  if (!field) {
    return null
  }
  if (field.kind === 'enum' && field.options) {
    return (
      <label className="field">
        <span>Valor</span>
        <select value={valor} onChange={(event) => onChange(event.target.value)} required>
          <option value="">Selecione</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {VALUE_LABELS[option] ? `${option} — ${VALUE_LABELS[option]}` : option}
            </option>
          ))}
        </select>
      </label>
    )
  }

  return (
    <label className="field">
      <span>Valor</span>
      <input
        value={valor}
        onChange={(event) => onChange(event.target.value)}
        inputMode={field.kind === 'integer' ? 'numeric' : field.kind === 'decimal' ? 'decimal' : 'text'}
        autoComplete="off"
        spellCheck={false}
        maxLength={80}
        required
      />
    </label>
  )
}

function selectedAttribute(choice: Choice, attribute: string): string {
  const fields = fieldsFor(choice)
  if (fields.some((field) => field.id === attribute)) {
    return attribute
  }
  return fields.find((field) => field.id === 'text')?.id ?? 'text'
}
