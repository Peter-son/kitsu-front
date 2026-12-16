import { fieldsFor, isChoice, type FilterField } from './filters'

const PATH_ID = /^[1-9]\d{0,9}$/
const INTEGER_VALUE = /^\d{1,9}$/
const DECIMAL_VALUE = /^\d{1,3}(\.\d{1,2})?$/
const TEXT_VALUE = /^[\p{L}\p{N}][\p{L}\p{N} ._'+-]{0,79}$/u

export function validarId(id: string): string | null {
  if (!PATH_ID.test(id)) {
    return 'O identificador deve ser um número inteiro positivo.'
  }
  return null
}

export function validarFiltro(escolha: string, atributo: string, valor: string): string | null {
  if (!isChoice(escolha)) {
    return 'A escolha deve ser anime ou manga.'
  }
  const field = fieldsFor(escolha).find((item) => item.id === atributo)
  if (!field) {
    return 'O atributo informado não é aceito para esta busca.'
  }
  if (!valorAceito(field, valor)) {
    return 'O valor informado não é aceito para o atributo selecionado.'
  }
  return null
}

function valorAceito(field: FilterField, valor: string): boolean {
  if (valor.trim().length === 0 || valor.length > 80) {
    return false
  }
  if (field.kind === 'enum') {
    return field.options?.includes(valor) ?? false
  }
  if (field.kind === 'integer') {
    return INTEGER_VALUE.test(valor)
  }
  if (field.kind === 'decimal') {
    return DECIMAL_VALUE.test(valor)
  }
  return TEXT_VALUE.test(valor)
}
