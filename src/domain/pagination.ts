export const LIMITE_PADRAO = 10
export const DESLOCAMENTO_PADRAO = 0
export const DESLOCAMENTO_MAXIMO = 99_999_999
export const LIMITES = [10, 15, 20] as const

const LIMITE = /^(10|15|20)$/
const DESLOCAMENTO = /^(?:0|[1-9]\d{0,7})$/

export type PageQuery = {
  limit: number
  offset: number
}

export function validarPaginacao(limite: string | null, deslocamento: string | null): string | null {
  if (limite !== null && !LIMITE.test(limite)) {
    return 'O limite da página deve ser 10, 15 ou 20.'
  }
  if (deslocamento !== null && !DESLOCAMENTO.test(deslocamento)) {
    return 'O deslocamento da página deve ser um número inteiro entre 0 e 99999999.'
  }
  return null
}

export function lerPaginacao(limite: string | null, deslocamento: string | null): PageQuery {
  return {
    limit: limite === null ? LIMITE_PADRAO : Number(limite),
    offset: deslocamento === null ? DESLOCAMENTO_PADRAO : Number(deslocamento),
  }
}

export function paginacaoDaUrl(params: URLSearchParams): { error: string | null; page: PageQuery } {
  const limite = params.get('page[limit]')
  const deslocamento = params.get('page[offset]')
  const error = validarPaginacao(limite, deslocamento)
  if (error) {
    return { error, page: { limit: LIMITE_PADRAO, offset: DESLOCAMENTO_PADRAO } }
  }
  return { error: null, page: lerPaginacao(limite, deslocamento) }
}

export function definirPaginacao(params: URLSearchParams, page: PageQuery): URLSearchParams {
  const next = new URLSearchParams(params)
  if (page.limit === LIMITE_PADRAO) {
    next.delete('page[limit]')
  } else {
    next.set('page[limit]', String(page.limit))
  }
  if (page.offset === DESLOCAMENTO_PADRAO) {
    next.delete('page[offset]')
  } else {
    next.set('page[offset]', String(page.offset))
  }
  return next
}

export function pageSearch(page: PageQuery): URLSearchParams {
  const query = new URLSearchParams()
  query.set('page[limit]', String(page.limit))
  query.set('page[offset]', String(page.offset))
  return query
}

export function textoConsulta(path: string, page: PageQuery): string {
  return `GET /desafio${path}?page[limit]=${page.limit}&page[offset]=${page.offset}`
}

export function podeAvancar(page: PageQuery, count: number): boolean {
  return count === page.limit && page.offset <= DESLOCAMENTO_MAXIMO - page.limit
}
