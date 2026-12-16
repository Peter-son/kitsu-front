import { describe, expect, it } from 'vitest'
import { clip, detailPath, readList, readOne, readSearches, safeImageUrl, toPlainText } from './media'
import { apiUrl, filterPath } from './path'
import type { MediaDatum } from './types'
import {
  definirPaginacao,
  lerPaginacao,
  pageSearch,
  paginacaoDaUrl,
  podeAvancar,
  textoConsulta,
  validarPaginacao,
} from './pagination'
import { validarFiltro, validarId } from './validation'

describe('validação', () => {
  it('aceita identificador positivo sem zero à esquerda', () => {
    expect(validarId('1')).toBeNull()
    expect(validarId('27')).toBeNull()
    expect(validarId('0')).toBe('O identificador deve ser um número inteiro positivo.')
    expect(validarId('01')).toBe('O identificador deve ser um número inteiro positivo.')
    expect(validarId('1.2')).toBe('O identificador deve ser um número inteiro positivo.')
  })

  it('aceita os filtros usados no backend e recusa o resto', () => {
    expect(validarFiltro('anime', 'categories', 'adventure')).toBeNull()
    expect(validarFiltro('manga', 'chapterCount', '4')).toBeNull()
    expect(validarFiltro('anime', 'season', 'winter')).toBeNull()
    expect(validarFiltro('manga', 'subtype', 'manga')).toBeNull()
    expect(validarFiltro('anime', 'subtype', 'manga')).toBe('O valor informado não é aceito para o atributo selecionado.')
    expect(validarFiltro('episodio', 'text', 'a')).toBe('A escolha deve ser anime ou manga.')
    expect(validarFiltro('anime', 'chapterCount', '4')).toBe('O atributo informado não é aceito para esta busca.')
    expect(validarFiltro('anime', 'season', 'autumn')).toBe('O valor informado não é aceito para o atributo selecionado.')
    expect(validarFiltro('anime', 'text', 'a..b')).toBeNull()
  })
})

describe('paginação', () => {
  it('aceita 10, 15 ou 20 itens e deslocamento até 99999999', () => {
    expect(validarPaginacao(null, null)).toBeNull()
    expect(validarPaginacao('10', '0')).toBeNull()
    expect(validarPaginacao('15', '0')).toBeNull()
    expect(validarPaginacao('20', '99999999')).toBeNull()
    expect(lerPaginacao(null, null)).toEqual({ limit: 10, offset: 0 })
    expect(lerPaginacao('15', '40')).toEqual({ limit: 15, offset: 40 })
  })

  it('recusa limites fora de 10, 15 e 20', () => {
    expect(validarPaginacao('1', null)).toBe('O limite da página deve ser 10, 15 ou 20.')
    expect(validarPaginacao('12', null)).toBe('O limite da página deve ser 10, 15 ou 20.')
    expect(validarPaginacao('25', null)).toBe('O limite da página deve ser 10, 15 ou 20.')
    expect(validarPaginacao('01', '0')).toBe('O limite da página deve ser 10, 15 ou 20.')
    expect(validarPaginacao('', '0')).toBe('O limite da página deve ser 10, 15 ou 20.')
    expect(validarPaginacao('abc', '0')).toBe('O limite da página deve ser 10, 15 ou 20.')
    expect(validarPaginacao('10', '-1')).toBe(
      'O deslocamento da página deve ser um número inteiro entre 0 e 99999999.',
    )
    expect(validarPaginacao('10', '100000000')).toBe(
      'O deslocamento da página deve ser um número inteiro entre 0 e 99999999.',
    )
    expect(validarPaginacao('10', '01')).toBe(
      'O deslocamento da página deve ser um número inteiro entre 0 e 99999999.',
    )
    expect(validarPaginacao('10', '')).toBe(
      'O deslocamento da página deve ser um número inteiro entre 0 e 99999999.',
    )
  })

  it('envia page[limit] e page[offset] e guarda a página na consulta', () => {
    expect(pageSearch({ limit: 20, offset: 40 }).toString()).toBe('page%5Blimit%5D=20&page%5Boffset%5D=40')
    expect(textoConsulta('/animesAlta', { limit: 10, offset: 0 })).toBe(
      'GET /desafio/animesAlta?page[limit]=10&page[offset]=0',
    )
    const params = new URLSearchParams('escolha=anime&page[limit]=25')
    expect(paginacaoDaUrl(params).error).toBe('O limite da página deve ser 10, 15 ou 20.')
    const next = definirPaginacao(params, { limit: 15, offset: 0 })
    expect(next.get('escolha')).toBe('anime')
    expect(next.get('page[limit]')).toBe('15')
    expect(next.has('page[offset]')).toBe(false)
    const primeira = definirPaginacao(next, { limit: 10, offset: 0 })
    expect(primeira.has('page[limit]')).toBe(false)
    expect(podeAvancar({ limit: 10, offset: 0 }, 10)).toBe(true)
    expect(podeAvancar({ limit: 10, offset: 0 }, 9)).toBe(false)
    expect(podeAvancar({ limit: 20, offset: 99999990 }, 20)).toBe(false)
    expect(podeAvancar({ limit: 15, offset: 99999990 }, 15)).toBe(false)
  })
})

describe('caminhos', () => {
  it('monta a rota do filtro e recusa segmentos perigosos', () => {
    expect(filterPath('anime', 'categories', 'slice of life')).toBe('/filtrando/anime/categories/slice%20of%20life')
    expect(apiUrl(filterPath('anime', 'text', 'a..b'))).toBe('/desafio/filtrando/anime/text/a..b')
    expect(() => apiUrl('/filtrando/anime/text/..')).toThrow('Caminho de consulta inválido.')
    expect(() => apiUrl('//evil.test')).toThrow('Caminho de consulta inválido.')
  })
})

describe('respostas', () => {
  const payload = {
    data: {
      id: '1',
      type: 'anime',
      attributes: {
        canonicalTitle: 'Cowboy Bebop',
        synopsis: '<p>Um caçador</p>&nbsp;de recompensas',
        posterImage: {
          medium: 'https://media.kitsu.app/anime/poster.jpg',
          tiny: 'http://media.kitsu.app/insecure.jpg',
        },
        averageRating: '86.51',
        status: 'finished',
        nsfw: false,
      },
    },
  }

  it('lê um item e ignora imagem fora da lista permitida', () => {
    const item = readOne(payload)
    expect(item.attributes?.canonicalTitle).toBe('Cowboy Bebop')
    expect(item.attributes?.posterImage?.medium).toContain('https://media.kitsu.app/')
    expect(item.attributes?.posterImage?.tiny).toBeUndefined()
    expect(toPlainText(item.attributes?.synopsis)).toBe('Um caçador de recompensas')
    expect(clip('abcdef', 4)).toBe('abc…')
  })

  it('lê lista, relatório e descarta url insegura', () => {
    expect(readList({ data: [payload.data, { id: '', type: 'anime' }] })).toHaveLength(1)
    expect(readSearches([['Cowboy Bebop', 'anime', 2]])).toEqual([
      { title: 'Cowboy Bebop', type: 'anime', count: 2 },
    ])
    expect(() => readSearches({ data: [] })).toThrow('A resposta do relatório não tem o formato esperado.')
    expect(safeImageUrl('javascript:alert(1)')).toBeNull()
    expect(safeImageUrl('https://evil.test/poster.jpg')).toBeNull()
    expect(safeImageUrl('https://user:pass@media.kitsu.app/a.jpg')).toBeNull()
  })

  it('escolhe a rota interna pelo tipo', () => {
    const anime: MediaDatum = { id: '12', type: 'anime', attributes: null }
    const manga: MediaDatum = { id: '4', type: 'manga', attributes: null }
    const broken: MediaDatum = { id: '01', type: 'anime', attributes: null }
    expect(detailPath(anime)).toBe('/animes/12')
    expect(detailPath(manga)).toBe('/mangas/4')
    expect(detailPath(broken)).toBeNull()
  })
})
