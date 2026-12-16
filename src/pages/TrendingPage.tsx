import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { MediaList } from '../components/MediaList'
import { Page } from '../components/Page'
import { Pagination } from '../components/Pagination'
import { QueryPanel } from '../components/QueryPanel'
import { paginacaoDaUrl, definirPaginacao, textoConsulta, type PageQuery } from '../domain/pagination'
import { useApi } from '../hooks/useApi'
import { getTrendingAnime, getTrendingManga } from '../services/kitsuApi'

type TrendingPageProps = {
  kind: 'anime' | 'manga'
}

const COPY = {
  anime: {
    title: 'Animes em alta',
    lede: 'Animes mais populares. Cada página traz 10, 15 ou 20 itens.',
    path: '/animesAlta',
  },
  manga: {
    title: 'Mangás em alta',
    lede: 'Mangás mais populares. Cada página traz 10, 15 ou 20 itens.',
    path: '/mangasAlta',
  },
} as const

export function TrendingPage({ kind }: TrendingPageProps) {
  const copy = COPY[kind]
  const [params, setParams] = useSearchParams()
  const { error: pageError, page } = paginacaoDaUrl(params)
  const { limit, offset } = page
  const loader = useCallback(
    (signal: AbortSignal) =>
      kind === 'anime'
        ? getTrendingAnime({ limit, offset }, signal)
        : getTrendingManga({ limit, offset }, signal),
    [kind, limit, offset],
  )
  const state = useApi(pageError === null, loader)

  function changePage(next: PageQuery) {
    setParams(definirPaginacao(params, next))
  }

  return (
    <Page
      title={copy.title}
      lede={copy.lede}
      endpoint={pageError ? `GET /desafio${copy.path}` : textoConsulta(copy.path, page)}
    >
      {pageError ? (
        <>
          <p className="panel panel-error" role="alert">
            {pageError}
          </p>
          <Pagination invalid limit={limit} offset={offset} count={0} onChange={changePage} />
        </>
      ) : (
        <QueryPanel state={state}>
          {(items) => (
            <>
              <Pagination limit={limit} offset={offset} count={items.length} onChange={changePage} />
              <MediaList items={items} />
            </>
          )}
        </QueryPanel>
      )}
    </Page>
  )
}
