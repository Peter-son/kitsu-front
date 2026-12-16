export type PosterImage = {
  tiny?: string
  small?: string
  medium?: string
  large?: string
  original?: string
}

export type MediaTitles = {
  en?: string
  en_jp?: string
  ja_jp?: string
}

export type MediaAttributes = {
  canonicalTitle?: string
  slug?: string
  synopsis?: string
  titles?: MediaTitles
  averageRating?: string
  posterImage?: PosterImage
  subtype?: string
  status?: string
  ageRating?: string
  startDate?: string
  endDate?: string
  episodeCount?: number
  episodeLength?: number
  chapterCount?: number
  volumeCount?: number
  serialization?: string
  popularityRank?: number
  ratingRank?: number
  userCount?: number
  favoritesCount?: number
  nsfw?: boolean
}

export type MediaDatum = {
  id: string
  type: string
  attributes: MediaAttributes | null
}

export type SearchRow = {
  title: string
  type: string
  count: number
}

export type Fact = {
  label: string
  value: string
}
