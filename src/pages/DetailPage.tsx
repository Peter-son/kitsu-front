import { useCallback } from 'react'
import { useNavigate, useParams } from 'react-router'
import { IdForm } from '../components/IdForm'
import { MediaDetail } from '../components/MediaDetail'
import { Page } from '../components/Page'
import { QueryPanel } from '../components/QueryPanel'
import { validarId } from '../domain/validation'
import { useApi } from '../hooks/useApi'
import { getAnime, getManga } from '../services/kitsuApi'

type DetailPageProps = {
  kind: 'anime' | 'manga'
}

export function DetailPage({ kind }: DetailPageProps) {
  const params = useParams()
  const navigate = useNavigate()
  const id = params.id ?? ''
  const idError = validarId(id)
  const loader = useCallback(
    (signal: AbortSignal) => (kind === 'anime' ? getAnime(id, signal) : getManga(id, signal)),
    [kind, id],
  )
  const state = useApi(idError === null, loader)
  const noun = kind === 'anime' ? 'anime' : 'mangá'

  return (
    <Page
      title={kind === 'anime' ? 'Anime' : 'Mangá'}
      lede="A consulta por identificador registra o item no relatório de pesquisas."
      endpoint={kind === 'anime' ? `GET /desafio/anime/${id}` : `GET /desafio/manga/${id}`}
    >
      <IdForm
        key={id}
        label={`Identificador do ${noun}`}
        defaultValue={id}
        onSubmit={(nextId) => {
          void navigate(kind === 'anime' ? `/animes/${nextId}` : `/mangas/${nextId}`)
        }}
      />
      {idError ? (
        <p className="panel panel-error" role="alert">
          {idError}
        </p>
      ) : (
        <QueryPanel state={state}>{(item) => <MediaDetail item={item} />}</QueryPanel>
      )}
    </Page>
  )
}
