export type Choice = 'anime' | 'manga'

export type ValueKind = 'text' | 'integer' | 'decimal' | 'enum'

export type FilterField = {
  id: string
  label: string
  kind: ValueKind
  options?: readonly string[]
}

export const SEASONS = ['winter', 'spring', 'summer', 'fall'] as const
export const AGE_RATINGS = ['G', 'PG', 'R', 'R18'] as const
export const STATUSES = ['current', 'finished', 'tba', 'unreleased', 'upcoming'] as const
export const ANIME_SUBTYPES = ['ONA', 'OVA', 'TV', 'movie', 'music', 'special'] as const
export const MANGA_SUBTYPES = ['doujin', 'manga', 'manhua', 'manhwa', 'novel', 'oel', 'oneshot'] as const

export const ANIME_FIELDS: readonly FilterField[] = [
  { id: 'text', label: 'Texto', kind: 'text' },
  { id: 'id', label: 'Identificador', kind: 'integer' },
  { id: 'slug', label: 'Slug', kind: 'text' },
  { id: 'season', label: 'Temporada', kind: 'enum', options: SEASONS },
  { id: 'seasonYear', label: 'Ano da temporada', kind: 'integer' },
  { id: 'year', label: 'Ano', kind: 'integer' },
  { id: 'streamers', label: 'Streamer', kind: 'text' },
  { id: 'genres', label: 'Gênero', kind: 'text' },
  { id: 'categories', label: 'Categoria', kind: 'text' },
  { id: 'ageRating', label: 'Classificação', kind: 'enum', options: AGE_RATINGS },
  { id: 'averageRating', label: 'Nota média', kind: 'decimal' },
  { id: 'episodeCount', label: 'Quantidade de episódios', kind: 'integer' },
  { id: 'episodeLength', label: 'Duração do episódio', kind: 'integer' },
  { id: 'totalLength', label: 'Duração total', kind: 'integer' },
  { id: 'subtype', label: 'Subtipo', kind: 'enum', options: ANIME_SUBTYPES },
  { id: 'status', label: 'Situação', kind: 'enum', options: STATUSES },
]

export const MANGA_FIELDS: readonly FilterField[] = [
  { id: 'text', label: 'Texto', kind: 'text' },
  { id: 'id', label: 'Identificador', kind: 'integer' },
  { id: 'slug', label: 'Slug', kind: 'text' },
  { id: 'year', label: 'Ano', kind: 'integer' },
  { id: 'averageRating', label: 'Nota média', kind: 'decimal' },
  { id: 'genres', label: 'Gênero', kind: 'text' },
  { id: 'categories', label: 'Categoria', kind: 'text' },
  { id: 'ageRating', label: 'Classificação', kind: 'enum', options: AGE_RATINGS },
  { id: 'subtype', label: 'Subtipo', kind: 'enum', options: MANGA_SUBTYPES },
  { id: 'status', label: 'Situação', kind: 'enum', options: STATUSES },
  { id: 'chapterCount', label: 'Quantidade de capítulos', kind: 'integer' },
  { id: 'volumeCount', label: 'Quantidade de volumes', kind: 'integer' },
  { id: 'serialization', label: 'Serialização', kind: 'text' },
]

export function isChoice(value: string): value is Choice {
  return value === 'anime' || value === 'manga'
}

export function fieldsFor(choice: Choice): readonly FilterField[] {
  return choice === 'anime' ? ANIME_FIELDS : MANGA_FIELDS
}
