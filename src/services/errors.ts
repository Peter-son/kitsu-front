export class ApiError extends Error {
  readonly status: number
  readonly erro: string

  constructor(status: number, erro: string, mensagem: string) {
    super(mensagem)
    this.name = 'ApiError'
    this.status = status
    this.erro = erro
  }
}

export function messageFromUnknown(error: unknown): string {
  if (error instanceof ApiError || error instanceof Error) {
    return error.message || 'Não foi possível concluir a consulta.'
  }
  return 'Não foi possível concluir a consulta.'
}
