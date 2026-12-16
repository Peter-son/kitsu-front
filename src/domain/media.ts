import type { Fact, MediaAttributes, MediaDatum, MediaTitles, PosterImage, SearchRow } from './types'

const IMAGE_HOSTS = new Set(['media.kitsu.app', 'media.kitsu.io'])

const STATUS_LABEL: Record<string, string> = {
  current: 'Em andamento',
  finished: 'Concluído',
  tba: 'A anunciar',
  unreleased: 'Não lançado',
  upcoming: 'Em breve',
}

export function safeImageUrl(value: unknown): string | null {
  if (typeof value !== 'string' || value.length === 0 || value.length > 500) {
    return null
  }
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username !== '' || url.password !== '') {
      return null
    }
    if (!IMAGE_HOSTS.has(url.hostname)) {
      return null
    }
    return url.toString()
  } catch {
    return null
  }
}

export function readOne(payload: unknown): MediaDatum {
  const record = asRecord(payload)
  const datum = record ? readDatum(record.data) : null
  if (!datum) {
    throw new Error('A resposta não tem o formato esperado.')
  }
  return datum
}

export function readList(payload: unknown): MediaDatum[] {
  const record = asRecord(payload)
  if (!record || !Array.isArray(record.data)) {
    throw new Error('A resposta não tem o formato esperado.')
  }
  return record.data.flatMap((item) => {
    const datum = readDatum(item)
    return datum ? [datum] : []
  })
}

export function readSearches(payload: unknown): SearchRow[] {
  if (!Array.isArray(payload)) {
    throw new Error('A resposta do relatório não tem o formato esperado.')
  }
  return payload.map((row, index) => readSearch(row, index))
}

export function toPlainText(value: string | undefined): string {
  if (!value) {
    return ''
  }
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

export function clip(value: string, max: number): string {
  if (value.length <= max) {
    return value
  }
  return `${value.slice(0, max - 1).trimEnd()}…`
}

export function typeLabel(type: string): string {
  if (type === 'anime') return 'Anime'
  if (type === 'manga') return 'Mangá'
  if (type === 'episode' || type === 'episodes') return 'Episódio'
  return type
}

export function mediaTitle(item: MediaDatum): string {
  const attributes = item.attributes
  return (
    firstText(
      attributes?.canonicalTitle,
      attributes?.titles?.en,
      attributes?.titles?.en_jp,
      attributes?.titles?.ja_jp,
      attributes?.slug,
      item.id,
    ) ?? 'Sem título'
  )
}

export function posterUrl(item: MediaDatum): string | null {
  const poster = item.attributes?.posterImage
  return poster?.medium ?? poster?.small ?? poster?.large ?? poster?.original ?? poster?.tiny ?? null
}

export function detailPath(item: MediaDatum): string | null {
  if (!/^[1-9]\d{0,9}$/.test(item.id)) {
    return null
  }
  if (item.type === 'anime') return `/animes/${item.id}`
  if (item.type === 'manga') return `/mangas/${item.id}`
  if (item.type === 'episode' || item.type === 'episodes') return `/episodios/${item.id}`
  return null
}

export function mediaFacts(item: MediaDatum): Fact[] {
  const attributes = item.attributes
  if (!attributes) {
    return []
  }
  const facts: Fact[] = []
  add(facts, 'Subtipo', attributes.subtype)
  add(facts, 'Situação', attributes.status ? (STATUS_LABEL[attributes.status] ?? attributes.status) : undefined)
  add(facts, 'Nota', attributes.averageRating)
  add(facts, 'Classificação', attributes.ageRating)
  add(facts, 'Início', formatDate(attributes.startDate))
  add(facts, 'Fim', formatDate(attributes.endDate))
  add(facts, 'Episódios', count(attributes.episodeCount))
  add(facts, 'Duração', attributes.episodeLength && attributes.episodeLength > 0 ? `${attributes.episodeLength} min` : undefined)
  add(facts, 'Capítulos', count(attributes.chapterCount))
  add(facts, 'Volumes', count(attributes.volumeCount))
  add(facts, 'Serialização', attributes.serialization)
  add(facts, 'Popularidade', rank(attributes.popularityRank))
  add(facts, 'Ranking', rank(attributes.ratingRank))
  add(facts, 'Favoritos', count(attributes.favoritesCount))
  add(facts, 'Usuários', count(attributes.userCount))
  return facts
}

function readDatum(value: unknown): MediaDatum | null {
  const record = asRecord(value)
  if (!record) {
    return null
  }
  const id = optionalString(record.id)
  const type = optionalString(record.type)
  if (!id || !type) {
    return null
  }
  const attributes = asRecord(record.attributes)
  return {
    id,
    type,
    attributes: attributes ? readAttributes(attributes) : null,
  }
}

function readAttributes(record: Record<string, unknown>): MediaAttributes {
  const attributes: MediaAttributes = {}
  assign(attributes, 'canonicalTitle', optionalString(record.canonicalTitle))
  assign(attributes, 'slug', optionalString(record.slug))
  assign(attributes, 'synopsis', optionalString(record.synopsis))
  assign(attributes, 'titles', readTitles(record.titles))
  assign(attributes, 'averageRating', optionalString(record.averageRating))
  assign(attributes, 'posterImage', readPoster(record.posterImage))
  assign(attributes, 'subtype', optionalString(record.subtype))
  assign(attributes, 'status', optionalString(record.status))
  assign(attributes, 'ageRating', optionalString(record.ageRating))
  assign(attributes, 'startDate', optionalString(record.startDate))
  assign(attributes, 'endDate', optionalString(record.endDate))
  assign(attributes, 'episodeCount', optionalNumber(record.episodeCount))
  assign(attributes, 'episodeLength', optionalNumber(record.episodeLength))
  assign(attributes, 'chapterCount', optionalNumber(record.chapterCount))
  assign(attributes, 'volumeCount', optionalNumber(record.volumeCount))
  assign(attributes, 'serialization', optionalString(record.serialization))
  assign(attributes, 'popularityRank', optionalNumber(record.popularityRank))
  assign(attributes, 'ratingRank', optionalNumber(record.ratingRank))
  assign(attributes, 'userCount', optionalNumber(record.userCount))
  assign(attributes, 'favoritesCount', optionalNumber(record.favoritesCount))
  if (typeof record.nsfw === 'boolean') {
    attributes.nsfw = record.nsfw
  }
  return attributes
}

function readTitles(value: unknown): MediaTitles | undefined {
  const record = asRecord(value)
  if (!record) {
    return undefined
  }
  const titles: MediaTitles = {}
  assign(titles, 'en', optionalString(record.en))
  assign(titles, 'en_jp', optionalString(record.en_jp))
  assign(titles, 'ja_jp', optionalString(record.ja_jp))
  if (!titles.en && !titles.en_jp && !titles.ja_jp) {
    return undefined
  }
  return titles
}

function readPoster(value: unknown): PosterImage | undefined {
  const record = asRecord(value)
  if (!record) {
    return undefined
  }
  const poster: PosterImage = {}
  assign(poster, 'tiny', safeImageUrl(record.tiny))
  assign(poster, 'small', safeImageUrl(record.small))
  assign(poster, 'medium', safeImageUrl(record.medium))
  assign(poster, 'large', safeImageUrl(record.large))
  assign(poster, 'original', safeImageUrl(record.original))
  if (!poster.tiny && !poster.small && !poster.medium && !poster.large && !poster.original) {
    return undefined
  }
  return poster
}

function readSearch(value: unknown, index: number): SearchRow {
  if (!Array.isArray(value) || value.length < 3) {
    throw new Error(`O item ${index + 1} do relatório não tem o formato esperado.`)
  }
  const count = typeof value[2] === 'number' ? value[2] : Number(value[2])
  if (!Number.isFinite(count) || count < 0) {
    throw new Error(`A contagem do item ${index + 1} não é um número.`)
  }
  return {
    title: optionalString(value[0]) ?? 'Sem título',
    type: optionalString(value[1]) ?? '—',
    count,
  }
}

function assign<T extends object, K extends keyof T>(target: T, key: K, value: T[K] | null | undefined): void {
  if (value !== null && value !== undefined) {
    target[key] = value
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return null
}

function optionalString(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined
  }
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

function optionalNumber(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return undefined
  }
  return value
}

function firstText(...values: Array<string | undefined>): string | undefined {
  return values.find((value) => value !== undefined && value.trim().length > 0)
}

function add(facts: Fact[], label: string, value: string | undefined): void {
  if (value) {
    facts.push({ label, value })
  }
}

function count(value: number | undefined): string | undefined {
  if (value === undefined || value <= 0) {
    return undefined
  }
  return new Intl.NumberFormat('pt-BR').format(value)
}

function rank(value: number | undefined): string | undefined {
  if (value === undefined || value <= 0) {
    return undefined
  }
  return `#${new Intl.NumberFormat('pt-BR').format(value)}`
}

function formatDate(value: string | undefined): string | undefined {
  if (!value) {
    return undefined
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value)
  if (!match) {
    return value
  }
  return `${match[3]}/${match[2]}/${match[1]}`
}
