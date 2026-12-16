import { apiUrl } from '../domain/path'
import { ApiError } from './errors'

export async function getJson(path: string, signal: AbortSignal, query?: URLSearchParams): Promise<unknown> {
  const search = query?.toString()
  const url = search ? `${apiUrl(path)}?${search}` : apiUrl(path)
  let response: Response
  try {
    response = await fetch(url, {
      method: 'GET',
      signal,
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
      cache: 'no-store',
      redirect: 'error',
    })
  } catch (error) {
    if (signal.aborted) {
      throw error
    }
    throw new Error('Não foi possível consultar o backend. Confira se a API está em execução.')
  }

  const text = await response.text()
  const payload = parseJson(text)

  if (!response.ok) {
    if (isErroResposta(payload)) {
      throw new ApiError(payload.status, payload.erro, payload.mensagem)
    }
    throw new ApiError(response.status, response.statusText || 'Erro', fallbackMessage(response.status))
  }

  if (payload === undefined) {
    throw new Error('A resposta não tem o formato esperado.')
  }
  return payload
}

function parseJson(text: string): unknown | undefined {
  if (text.trim().length === 0) {
    return undefined
  }
  try {
    return JSON.parse(text) as unknown
  } catch {
    return undefined
  }
}

function isErroResposta(value: unknown): value is { status: number; erro: string; mensagem: string } {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const record = value as Record<string, unknown>
  return typeof record.status === 'number' && typeof record.erro === 'string' && typeof record.mensagem === 'string'
}

function fallbackMessage(status: number): string {
  if (status === 404) {
    return 'Nenhum resultado encontrado para a busca informada.'
  }
  if (status === 422) {
    return 'Os parâmetros informados não são aceitos nesta busca.'
  }
  if (status === 502 || status === 504) {
    return 'Não foi possível consultar a API Kitsu.'
  }
  return 'A consulta não foi concluída.'
}
