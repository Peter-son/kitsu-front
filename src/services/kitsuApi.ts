import { readList, readOne, readSearches } from '../domain/media'
import { pageSearch, type PageQuery } from '../domain/pagination'
import { filterPath } from '../domain/path'
import type { MediaDatum, SearchRow } from '../domain/types'
import { getJson } from './http'

export function getAnime(id: string, signal: AbortSignal): Promise<MediaDatum> {
  return getJson(`/anime/${encodeURIComponent(id)}`, signal).then(readOne)
}

export function getTrendingAnime(page: PageQuery, signal: AbortSignal): Promise<MediaDatum[]> {
  return getJson('/animesAlta', signal, pageSearch(page)).then(readList)
}

export function getManga(id: string, signal: AbortSignal): Promise<MediaDatum> {
  return getJson(`/manga/${encodeURIComponent(id)}`, signal).then(readOne)
}

export function getTrendingManga(page: PageQuery, signal: AbortSignal): Promise<MediaDatum[]> {
  return getJson('/mangasAlta', signal, pageSearch(page)).then(readList)
}

export function getEpisode(id: string, signal: AbortSignal): Promise<MediaDatum> {
  return getJson(`/episodio/${encodeURIComponent(id)}`, signal).then(readOne)
}

export function filterMedia(
  escolha: string,
  atributo: string,
  valor: string,
  page: PageQuery,
  signal: AbortSignal,
): Promise<MediaDatum[]> {
  return getJson(filterPath(escolha, atributo, valor), signal, pageSearch(page)).then(readList)
}

export function getSearches(signal: AbortSignal): Promise<SearchRow[]> {
  return getJson('/itensPesquisados', signal).then(readSearches)
}
